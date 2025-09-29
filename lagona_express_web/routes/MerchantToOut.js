const mysql = require("./repository/lagonaDb");
//const moment = require('moment');
var express = require("express");
const { MerchantValidator } = require("./controller/middleware");
const verifyJWT = require("../middleware/authenticator");
const {
  JsonErrorResponse,
  JsonSuccess,
  JsonWarningResponse,
  MessageStatus,
  JsonDataResponse,
} = require("./repository/response");
const { InsertTable, Select, Update } = require("./repository/dbconnect");
const {
  SelectStatement,
  InsertStatement,
  UpdateStatement,
  GetCurrentDatetime,
} = require("./repository/customhelper");
const { generateCode, refineCurrencyInput } = require("./repository/helper");
const { DataModeling } = require("./model/lagonaDb");
const { sq } = require("date-fns/locale");
const { or } = require("sequelize");
const { sendNotification } = require("./controller/onesignal");
var router = express.Router();
//const currentDate = moment();

/* GET home page. */
router.get("/", function (req, res, next) {
  MerchantValidator(req, res, "MerchantToOutLayout");
});

module.exports = router;

router.get("/loadToOut", (req, res) => {
  try {
    let merchant_id = req.session.merchant_id;
    let sql = `
    SELECT *,
    CONCAT(mc_first_name,' ',mc_last_name) as mo_fullname
    FROM master_order
    INNER JOIN master_customer ON master_order.mo_customer_id = mc_customer_id
    WHERE mo_merchant_id = '${merchant_id}'
    AND mo_order_status = 'Paid'`;

    Select(sql, (err, result) => {
      if (err) {
        console.error(err);
        res.json(JsonErrorResponse(err));
      }
      if (result != 0) {
        let data = DataModeling(result, "mo_");
        res.json(JsonDataResponse(data));
      } else {
        res.json(JsonDataResponse(result));
      }
    });
  } catch (error) {
    console.log(error);
    res.json(JsonErrorResponse(error));
  }
});

router.post("/viewCompleteOrder", async (req, res) => {
  try {
    let order_id = req.body.order_id;

    let sqldetails = `SELECT
      mo_order_code as od_order_code,
      CONCAT(mc_first_name, ' ', mc_last_name) as od_customer,
      mr_rider_code as od_rider_code,
      CONCAT(mr_first_name, ' ', mr_last_name) as od_rider,
      ort_distance as od_distance,
      ort_del_fee as od_del_fee,
      mo_order_total as od_total
    FROM master_order
    INNER JOIN master_customer ON master_order.mo_customer_id = mc_customer_id
    INNER JOIN order_riders_table ON master_order.mo_order_id = ort_order_id AND ort_status = 'Rider Accepted'
    INNER JOIN master_rider ON order_riders_table.ort_rider_id = mr_rider_id
    WHERE mo_order_id = '${order_id}'`;

    let sqlorders = `SELECT 
      od.od_details_id,
      mo.mo_order_code as od_order_code,
      od.od_order_category,
      od.od_product_id,
      od.od_quantity,
      od.od_status,
      DATE_FORMAT(od.od_create_date, '%d-%m-%Y %H:%i:%s') AS od_create_date,
      COALESCE(mi.mi_item_name, mc.mc_combo_name, ms.ms_solo_name, me.me_extra_name) AS od_product_name,
      COALESCE(mi.mi_item_image, mc.mc_meal_image, ms.ms_meal_image, me.me_extra_image) AS od_product_image,
      COALESCE(mi.mi_item_price, mc.mc_price, ms.ms_price, me.me_extra_price) AS od_product_price
    FROM order_details od
    INNER JOIN master_order mo ON od.od_order_id = mo.mo_order_id
    LEFT JOIN menu_item mi ON od.od_order_category = 'Item' AND od.od_product_id = mi.mi_item_id
    LEFT JOIN menu_combo mc ON od.od_order_category = 'Combo' AND od.od_product_id = mc.mc_combo_id
    LEFT JOIN menu_solo ms ON od.od_order_category = 'Solo' AND od.od_product_id = ms.ms_solo_id
    LEFT JOIN menu_extras me ON od.od_order_category = 'Extras' AND od.od_product_id = me.me_extra_id
    WHERE od.od_order_id = '${order_id}'`;

    Select(sqldetails, (err, detailsResult) => {
      if (err) {
        console.error(err);
        return res.json(JsonErrorResponse(err));
      }

      if (detailsResult.length === 0) {
        return res.json(JsonDataResponse([]));
      }

      Select(sqlorders, (err, ordersResult) => {
        if (err) {
          console.error(err);
          return res.json(JsonErrorResponse(err));
        }
        let orderData = DataModeling(detailsResult, "od_");
        orderData[0].orders = DataModeling(ordersResult, "od_");

        return res.json(JsonDataResponse(orderData[0]));        
      });
    });
  } catch (error) {
    console.log(error);
    res.json(JsonErrorResponse(error));
  }
});

router.put("/riderOut", (req, res) => {
  try {
    const { order_id } = req.body;
    let orderstatus = "Rider Out";
    let riderStatus = "Rider Accepted";
    let paid_date = GetCurrentDatetime();

    let selectRiderStmt = `
      SELECT ort_details_rider_id, ort_rider_id, ort_del_fee
      FROM order_riders_table 
      WHERE ort_status = '${riderStatus}' AND ort_order_id = '${order_id}'`;

    Select(selectRiderStmt, (err, results) => {
      if (err) {
        console.error("Error fetching rider_id:", err);
        return res.json(JsonErrorResponse(err));
      }

      if (results.length === 0) {
        return res.json(JsonErrorResponse("No Rider Found"));
      }

      let ort_id = results[0].ort_details_rider_id;
      let rider_id = results[0].ort_rider_id;
      let del_fee = results[0].ort_del_fee;
      let riderIdString = String(rider_id).trim();
      let deductionAmount = (15 / 100) * del_fee;

      console.log("Rider ID:", rider_id, "Type:", typeof rider_id);
      console.log("Deduction Amount:", deductionAmount);

      if (!riderIdString) { 
        console.error("Error: Invalid rider_id. Notification not sent.");
        return res.json(JsonErrorResponse("Invalid Rider ID"));
      }

      let updateRiderStmt = UpdateStatement(
        "order_riders_table",
        "ort",
        ["status", "take_order_out"],
        ["details_rider_id"]
      );
      let updateRiderData = [orderstatus, paid_date, ort_id];

      Update(updateRiderStmt, updateRiderData, (err, result) => {
        if (err) {
          console.error("Error updating rider status:", err);
          return res.json(JsonErrorResponse(err));
        }

        let updateOrderStmt = UpdateStatement(
          "master_order",
          "mo",
          ["order_status"],
          ["order_id"]
        );
        let updateOrderData = [orderstatus, order_id];

        Update(updateOrderStmt, updateOrderData, (err, result) => {
          if (err) {
            console.error("Error updating master_order:", err);
            return res.json(JsonErrorResponse(err));
          }

          let updateBudgetStmt = `
            UPDATE master_rider 
            SET mr_budget = mr_budget - '${deductionAmount}' 
            WHERE mr_rider_id = '${rider_id}'`;

          Update(updateBudgetStmt, (err, result) => {
            if (err) {
              console.error("Error deducting from rider's budget:", err);
              return res.json(JsonErrorResponse(err));
            }

            let message = {
              contents: { en: `Order #${order_id} is out for delivery!` },
              include_external_user_ids: [riderIdString],
              data: { order_id: order_id, status: "Rider Out" },
            };

            sendNotification(message, (err, response) => {
              if (err) {
                console.error("Error sending notification:", err);
              } else {
                console.log("Notification sent:", response);
              }
            });

            res.json(JsonSuccess());
          });
        });
      });
    });
  } catch (error) {
    console.log("Error:", error);
    res.json(JsonErrorResponse(error));
  }
});
