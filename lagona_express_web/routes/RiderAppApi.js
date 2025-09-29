const mysql = require("./repository/lagonaDb");
var express = require("express");
const jwt = require("jsonwebtoken");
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
  GetCurrentDatetimeAdd1Hour,
} = require("./repository/customhelper");
const { DataModeling } = require("./model/lagonaDb");
const { RiderLogin, generateCode } = require("./repository/helper");
const { EncrypterString, Encrypter } = require("./repository/crytography");
var router = express.Router();
const verifyJWT = require("../middleware/authenticator");
const sendMail = require("./utility/mailer");
const admin = require("./controller/firebase_admin");


module.exports = router;

//#region WitOut Token Api

router.post("/riderLogin", (req, res) => {
  try {
    const { username, password, fcm_token } = req.body;
    let role_type = "Rider";

    Encrypter(password, (err, encrypted) => {
      if (err) return console.error("Error: ", err);

      let sql = `SELECT
            mr_rider_id as rider_id,
            CONCAT(mr_first_name,' ',mr_last_name) as rider_fullname,
            mr_rider_account_status as status
            FROM master_rider
            WHERE mr_user_name = '${username}'
            AND mr_password = '${encrypted}'`;

      mysql
        .mysqlQueryPromise(sql)
        .then((result) => {
          if (result.length === 0) {
            return res.json({ msg: "incorrect" });
          }
          const user = result[0];
          if (user.status !== "Active") {
            return res.json({ msg: "inactive" });
          }
          result.forEach((row) => {
            row.role_type = role_type;
          });

          let data = RiderLogin(result);

          data.forEach((user) => {
            const tokenPayload = {
              rider_id: user.rider_id,
              rider_fullname: user.rider_fullname,
            };

            // const token = jwt.sign(tokenPayload, process.env._SECRET_KEY, {
            //   expiresIn: null,
            // });
            const token = jwt.sign(tokenPayload, process.env._SECRET_KEY);
            const encryptedToken = EncrypterString(token, {});

            req.session.jwt = encryptedToken;
            req.session.rider_id = user.rider_id;
            req.session.rider_fullname = user.rider_fullname;
            req.session.role_type = user.role_type;
            user.token = encryptedToken;
          });

          const riderId = result[0].rider_id;

          let tokenData = [];
          let columns = [];
          let arguments = [];

          if (fcm_token) {
            tokenData.push(fcm_token);
            columns.push("fcm_token");
          }

          if (riderId) {
            tokenData.push(riderId);
            arguments.push("rider_id");
          }

          let updateStatement = UpdateStatement(
            "master_rider",
            "mr",
            columns,
            arguments
          );

          Update(updateStatement, tokenData, (err, result) => {
            if (err) {
              console.error("Error: ", err);
              return res.json(JsonErrorResponse(err));
            }
            return res.json({ msg: "success", data: data, fcm_token: fcm_token });
          });
        })
        .catch((error) => {
          return res.json({ msg: "error", data: error });
        });
    });
  } catch (error) {
    console.log(error);
    res.json(JsonErrorResponse(error));
  }
});

//#endregion

//#region With Token Api

router.post("/loadStaion", verifyJWT, (req, res) => {
  try {
    let rider_id = req.body.rider_id;
    let sql = ` 
      SELECT
      mls_station_id,
      mls_load_name,
      mls_load_code,
      mls_qr_code,
      mls_load_address
      FROM master_load_station
      INNER JOIN master_rider ON master_load_station.mls_station_id = mr_load_id
      WHERE mr_rider_id = '${rider_id}'`;

    Select(sql, (err, result) => {
      if (err) {
        console.error(err);
        res.json(JsonErrorResponse(err));
      }
      if (result != 0) {
        let data = DataModeling(result, "mls_");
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

router.put("/getLocation", verifyJWT, (req, res) => {
  try {
    const { latitude, longitude, rider_id } = req.body;

    if (!rider_id) {
      return res.json(JsonWarningResponse("Rider ID is required."));
    }

    const numericRiderId = Number(rider_id);
    if (isNaN(numericRiderId)) {
      return res.json(JsonWarningResponse("Rider ID must be numeric."));
    }

    let data = [];
    let columns = [];
    let args = [];

    if (latitude !== null && latitude !== undefined && Number(latitude) !== 0) {
      const numericLatitude = Number(latitude);
      if (isNaN(numericLatitude)) {
        return res.json(JsonWarningResponse("Latitude must be numeric."));
      }
      data.push(numericLatitude);
      columns.push("latitude");
    }

    if (longitude !== null && longitude !== undefined && Number(longitude) !== 0) {
      const numericLongitude = Number(longitude);
      if (isNaN(numericLongitude)) {
        return res.json(JsonWarningResponse("Longitude must be numeric."));
      }
      data.push(numericLongitude);
      columns.push("longitude");
    }

    if (columns.length === 0) {
      return res.json(JsonWarningResponse("No location provided."));
    }

    data.push(numericRiderId);
    args.push("rider_id");

    let updateStatement = UpdateStatement("master_rider", "mr", columns, args);

    Update(updateStatement, data, (err, result) => {
      if (err) {
        console.error("Error: ", err);
        return res.json(JsonErrorResponse(err));
      }
      res.json(JsonSuccess());
    });
  } catch (error) {
    console.error(error);
    res.json(JsonErrorResponse(error));
  }
});

router.post("/riderTopUp", verifyJWT, async (req, res) => {
  try {
    const { rider_id, station_id, amount, attachment } = req.body;
    let status = "Requested";
    let create_date = GetCurrentDatetime();

    let checkStationQuery = SelectStatement(
      "SELECT * FROM master_load_station WHERE mls_station_id=?",
      [station_id]
    );

    let stationExists = await Check(checkStationQuery);
    if (!stationExists || stationExists.length === 0) {
      return res.json(JsonWarningResponse(MessageStatus.NOTEXISTLOADSTATION));
    }

    let sql = InsertStatement("rider_reload", "rr", [
      "rider_id",
      "load_station_id",
      "amount",
      "attachment",
      "create_date",
      "reload_status",
    ]);

    let data = [
      [rider_id, station_id, amount, attachment, create_date, status],
    ];
    InsertTable(sql, data, (err, result) => {
      if (err) {
        console.log(err);
        return res.json(JsonErrorResponse(err));
      }
      res.json(JsonSuccess());
    });
  } catch (error) {
    console.log(error);
    res.json(JsonErrorResponse(error));
  }
});

router.post("/viewAllTopUP", verifyJWT, async (req, res) => {
  try {
    let rider_id = req.body.rider_id;
    let sql = `
    SELECT 
    rr_amount,
    rr_create_date,
    mls_load_code as rr_reload_code,
    mls_load_name as rr_station_name,
    rr_reload_status
    FROM rider_reload
    INNER JOIN master_load_station ON rr_load_station_id = mls_station_id
    WHERE rr_rider_id = '${rider_id}'`;

    Select(sql, (err, result) => {
      if (err) {
        console.error(err);
        res.json(JsonErrorResponse(err));
      }
      if (result != 0) {
        let data = DataModeling(result, "rr_");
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

router.post("/selectTopUP", verifyJWT, async (req, res) => {
  try {
    let rider_id = req.body.rider_id;
    let create_date = req.body.create_date;
    let sql = `
    SELECT 
    rrh_amount,
    mls_load_code as rrh_load_station_code,
    mls_load_name as rrh_load_station_name,
    rrh_create_date,
    rrh_status,
    rrh_attachment,
    rrh_date_response
    FROM rider_reload_history
    INNER JOIN master_load_station ON rrh_load_station_id = mls_station_id
    WHERE rrh_rider_id = '${rider_id}'
    AND rrh_create_date = '${create_date}'`;

    Select(sql, (err, result) => {
      if (err) {
        console.error(err);
        res.json(JsonErrorResponse(err));
      }
      if (result != 0) {
        let data = DataModeling(result, "rrh_");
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

router.post("/viewWallet", verifyJWT, (req, res) => {
  try {
    let rider_id = req.body.rider_id;
    let sql = `SELECT
    mr_rider_id,
    mr_rider_code,
    mr_budget
    FROM master_rider
    WHERE mr_rider_id = '${rider_id}'`;

    Select(sql, (err, result) => {
      if (err) {
        console.error(err);
        res.json(JsonErrorResponse(err));
      }
      if (result != 0) {
        let data = DataModeling(result, "mr_");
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

router.post("/delivButton", verifyJWT, (req, res) => {
  try {
    const { rider_id, riderStatus } = req.body;

    if (!["Available", "Not Available"].includes(riderStatus)) {
      return res.json(
        JsonErrorResponse(
          "Invalid riderStatus. Must be 'Available' or 'Not Available'."
        )
      );
    }

    let data = [];
    let columns = [];
    let arguments = [];

    if (riderStatus) {
      data.push(riderStatus);
      columns.push("rider_status");
    }

    if (rider_id) {
      data.push(rider_id);
      arguments.push("rider_id");
    }

    let updateStatement = UpdateStatement(
      "master_rider",
      "mr",
      columns,
      arguments
    );

    Update(updateStatement, data, (err, result) => {
      if (err) {
        console.error("Error: ", err);
        return res.json(JsonErrorResponse("Failed to update rider status."));
      }
      res.json(JsonSuccess("Rider status updated successfully."));
    });
  } catch (error) {
    console.log(error);
    res.json(JsonErrorResponse(error));
  }
});

router.post("/getRiderStatus", verifyJWT, (req, res) => {
  try {
    let rider_id = req.body.rider_id;
    let sql = `SELECT
    mr_rider_status
    FROM master_rider
    WHERE mr_rider_id = '${rider_id}'`;

    Select(sql, (err, result) => {
      if (err) {
        console.error(err);
        res.json(JsonErrorResponse(err));
      }
      if (result != 0) {
        let data = DataModeling(result, "mr_");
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

router.post("/getOrder", verifyJWT, (req, res) => {
  try {
    let rider_id = req.body.rider_id;
    let sql = `SELECT
    ort_details_rider_id as mm_order_ride_id,
    mo_order_id as mm_order_id,
    mm_business_name as mm_merchant,
    CONCAT(mc_first_name,' ',mc_last_name) as mm_customer,
    mm_longitude as mm_merchant_lng,
    mm_latitude as mm_merchant_lat,
    mc_mobile as mm_customer_mobile,
    ca_longitude as mm_customer_lng,
    ca_latitude as mm_customer_lat,
    ort_distance as mm_distance,
    ort_del_fee as mm_del_fee,
    mo_order_status as mm_status
    FROM order_riders_table
    INNER JOIN master_order ON order_riders_table.ort_order_id = mo_order_id
    INNER JOIN master_merchant ON master_order.mo_merchant_id = mm_merchant_id
    INNER JOIN customer_address ON master_order.mo_address_id = ca_address_id
    LEFT JOIN master_customer ON master_order.mo_customer_id = mc_customer_id
    WHERE ort_rider_id = '${rider_id}'
    AND ort_status = 'Pending'
    AND mo_order_status = 'Pending'
    AND mo_order_id = ort_order_id`;

    Select(sql, (err, result) => {
      if (err) {
        console.error(err);
        res.json(JsonErrorResponse(err));
      }
      if (result != 0) {
        let data = DataModeling(result, "mm_");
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

router.post("/orderDetails", verifyJWT, (req, res) => {
  try {
    const { order_id, rider_id } = req.body;

    let sql = `
    SELECT
      ort_details_rider_id as mm_order_ride_id,
      mm_business_name as mm_merchant,
      mo_order_code as mm_order_code,
      CONCAT(mc_first_name,' ',mc_last_name) as mm_customer,
      mm_longitude as mm_merchant_lng,
      mm_latitude as mm_merchant_lat,
      mc_mobile as mm_customer_mobile,
      ca_longitude as mm_customer_lng,
      ca_latitude as mm_customer_lat,
      ort_distance as mm_distance,
      ort_del_fee as mm_del_fee
    FROM order_riders_table
    INNER JOIN master_order ON order_riders_table.ort_order_id = mo_order_id
    INNER JOIN master_merchant ON master_order.mo_merchant_id = mm_merchant_id
    INNER JOIN customer_address ON master_order.mo_address_id = ca_address_id
    LEFT JOIN master_customer ON master_order.mo_customer_id = mc_customer_id
    WHERE ort_order_id = '${order_id}'
    AND ort_rider_id = '${rider_id}'`;

    let sqldetails = `
       SELECT 
          mo.mo_order_code AS od_order_code,
          od.od_order_category,
          od.od_quantity,
          od.od_status,
          DATE_FORMAT(od.od_create_date, '%d-%m-%Y %H:%i:%s') AS od_create_date,
          COALESCE(mi.mi_item_name, mc.mc_combo_name, ms.ms_solo_name, me.me_extra_name) AS od_product_name,
          COALESCE(mi.mi_item_price, mc.mc_price, ms.ms_price, me.me_extra_price) AS od_product_price
      FROM order_details od
      INNER JOIN master_order mo ON od.od_order_id = mo.mo_order_id
      LEFT JOIN menu_item mi ON od.od_order_category = 'Item' AND od.od_product_id = mi.mi_item_id
      LEFT JOIN menu_combo mc ON od.od_order_category = 'Combo' AND od.od_product_id = mc.mc_combo_id
      LEFT JOIN menu_solo ms ON od.od_order_category = 'Solo' AND od.od_product_id = ms.ms_solo_id
      LEFT JOIN menu_extras me ON od.od_order_category = 'Extras' AND od.od_product_id = me.me_extra_id
      WHERE od.od_order_id = '${order_id}'`;

    Select(sql, (err, orderResult) => {
      if (err) {
        console.error(err);
        return res.json(JsonErrorResponse(err));
      }

      if (orderResult.length === 0) {
        return res.json(JsonDataResponse([]));
      }

      let orderData = orderResult[0];

      Select(sqldetails, (err, detailsResult) => {
        if (err) {
          console.error(err);
          return res.json(JsonErrorResponse(err));
        }

        orderData.orderDetails = detailsResult;
        res.json(JsonDataResponse([orderData]));
      });
    });
  } catch (error) {
    console.error(error);
    res.json(JsonErrorResponse(error));
  }
});

// router.put("/acceptOrder", verifyJWT, (req, res) => {
//   try {
//     const { order_rider_id, rider_id } = req.body;
//     if (!order_rider_id || !rider_id) {
//       return res.status(400).json({ success: false, message: "order_rider_id and rider_id are required" });
//     }

//     let checkQuery = `SELECT COUNT(*) AS count FROM order_riders_table WHERE ort_details_rider_id = '${order_rider_id}'`;

//     Select(checkQuery, (err, result) => {
//       if (err) {
//         console.error("Error checking order_rider_id:", err);
//         return res.status(500).json(JsonErrorResponse(err));
//       }

//       if (result[0].count === 0) {
//         return res.json(JsonWarningResponse(MessageStatus.NOTEXISTORDER));
//       }

//       let status = "Rider Accepted";
//       let paid_date = GetCurrentDatetime();

//       let data = [];
//       let columns = [];
//       let arguments = [];

//       if (paid_date) {
//         data.push(paid_date);
//         columns.push("accept_date");
//       }

//       if (status) {
//         data.push(status);
//         columns.push("status");
//       }

//       if (order_rider_id) {
//         data.push(order_rider_id);
//         arguments.push("details_rider_id");
//       }

//       let updateStatement = UpdateStatement(
//         "order_riders_table",
//         "ort",
//         columns,
//         arguments
//       );

//       Update(updateStatement, data, (err, result) => {
//         if (err) {
//           console.error("Error updating order_riders_table:", err);
//           return res.status(500).json(JsonErrorResponse(err));
//         }

//         let selectQuery = `SELECT
//           ort_details_rider_id as mm_order_ride_id,
//           mo_order_id as mm_order_id,
//           mm_business_name as mm_merchant,
//           CONCAT(mc_first_name,' ',mc_last_name) as mm_customer,
//           mm_longitude as mm_merchant_lng,
//           mm_latitude as mm_merchant_lat,
//           ca_longitude as mm_customer_lng,
//           ca_latitude as mm_customer_lat,
//           ort_distance as mm_distance,
//           ort_del_fee as mm_del_fee,
//           ort_status as mm_status
//         FROM order_riders_table
//         INNER JOIN master_order ON order_riders_table.ort_order_id = mo_order_id
//         INNER JOIN master_merchant ON master_order.mo_merchant_id = mm_merchant_id
//         INNER JOIN customer_address ON master_order.mo_address_id = ca_address_id
//         LEFT JOIN master_customer ON master_order.mo_customer_id = mc_customer_id
//         WHERE ort_rider_id = '${rider_id}'
//         AND ort_details_rider_id = '${order_rider_id}'`;

//         Select(selectQuery, (err, result) => {
//           if (err) {
//             console.error("Error fetching updated order data:", err);
//             return res.status(500).json(JsonErrorResponse(err));
//           }
//           res.json(JsonDataResponse(result));

//         });
//       });
//     });
//   } catch (error) {
//     console.log("Unexpected Error:", error);
//     res.status(500).json(JsonErrorResponse(error));
//   }
// });

router.put("/acceptOrder", verifyJWT, (req, res) => {
  try {
    const { order_rider_id, rider_id } = req.body;
    if (!order_rider_id || !rider_id) {
      return res.status(400).json({ success: false, message: "order_rider_id and rider_id are required" });
    }

    let checkQuery = `SELECT COUNT(*) AS count, ort_order_id FROM order_riders_table WHERE ort_details_rider_id = '${order_rider_id}'`;

    Select(checkQuery, (err, result) => {
      if (err) {
        console.error("Error checking order_rider_id:", err);
        return res.status(500).json(JsonErrorResponse(err));
      }

      if (result[0].count === 0) {
        return res.json(JsonWarningResponse(MessageStatus.NOTEXISTORDER));
      }

      const order_id = result[0].ort_order_id;
      let status = "Rider Accepted";
      let paid_date = GetCurrentDatetime();

      let data = [];
      let columns = [];
      let arguments = [];

      if (paid_date) {
        data.push(paid_date);
        columns.push("accept_date");
      }

      if (status) {
        data.push(status);
        columns.push("status");
      }

      if (order_rider_id) {
        data.push(order_rider_id);
        arguments.push("details_rider_id");
      }

      let updateStatement = UpdateStatement(
        "order_riders_table",
        "ort",
        columns,
        arguments
      );

      Update(updateStatement, data, (err, updateResult) => {
        if (err) {
          console.error("Error updating order_riders_table:", err);
          return res.status(500).json(JsonErrorResponse(err));
        }

        // 🔔 Fetch FCM tokens
        const orderDetailsQuery = `
          SELECT 
            mo_order_id,
            mo_customer_id,
            mo_merchant_id,
            c.mc_fcm_token,
            m.mm_fcm_token
          FROM master_order mo
          JOIN master_customer c ON mo.mo_customer_id = c.mc_customer_id
          JOIN master_merchant m ON mo.mo_merchant_id = m.mm_merchant_id
          WHERE mo_order_id = '${order_id}'
        `;

        Select(orderDetailsQuery, (err, orderDetailsResult) => {
          if (err || orderDetailsResult.length === 0) {
            console.error("Error fetching order details for notifications:", err);
            return res.json(JsonSuccess("Order accepted but notifications may have failed."));
          }

          const { mc_fcm_token, mm_fcm_token } = orderDetailsResult[0];

          if (mm_fcm_token) {
            const merchantMessage = {
              notification: {
                title: "Rider Accepted the Order",
                body: `Your order #${order_id} was accepted by a rider.`,
              },
              token: mm_fcm_token,
            };

            admin.messaging().send(merchantMessage)
              .then(response => console.log(`✅ Merchant notified for Order #${order_id}:`, response))
              .catch(error => console.error(`❌ Error notifying merchant:`, error));
          }

          if (mc_fcm_token) {
            const customerMessage = {
              notification: {
                title: "Rider Accepted Your Order",
                body: `A rider has accepted your order #${order_id}. It will be picked up soon.`,
              },
              token: mc_fcm_token,
            };

            admin.messaging().send(customerMessage)
              .then(response => console.log(`✅ Customer notified for Order #${order_id}:`, response))
              .catch(error => console.error(`❌ Error notifying customer:`, error));
          }

          // 🔁 Return updated order info
          let selectQuery = `SELECT
            ort_details_rider_id as mm_order_ride_id,
            mo_order_id as mm_order_id,
            mm_business_name as mm_merchant,
            CONCAT(mc_first_name,' ',mc_last_name) as mm_customer,
            mm_longitude as mm_merchant_lng,
            mm_latitude as mm_merchant_lat,
            ca_longitude as mm_customer_lng,
            ca_latitude as mm_customer_lat,
            ort_distance as mm_distance,
            ort_del_fee as mm_del_fee,
            ort_status as mm_status
          FROM order_riders_table
          INNER JOIN master_order ON order_riders_table.ort_order_id = mo_order_id
          INNER JOIN master_merchant ON master_order.mo_merchant_id = mm_merchant_id
          INNER JOIN customer_address ON master_order.mo_address_id = ca_address_id
          LEFT JOIN master_customer ON master_order.mo_customer_id = mc_customer_id
          WHERE ort_rider_id = '${rider_id}'
          AND ort_details_rider_id = '${order_rider_id}'`;

          Select(selectQuery, (err, result) => {
            if (err) {
              console.error("Error fetching updated order data:", err);
              return res.status(500).json(JsonErrorResponse(err));
            }
            res.json(JsonDataResponse(result));
          });
        });
      });
    });
  } catch (error) {
    console.log("Unexpected Error:", error);
    res.status(500).json(JsonErrorResponse(error));
  }
});

router.post("/orderStatus", verifyJWT, (req, res) => {
  try {
    let order_id = req.body.order_id;
    let rider_id = req.body.rider_id;
    let sql = `SELECT
    ort_status
    FROM order_riders_table
    WHERE ort_rider_id = '${rider_id}'
    AND ort_order_id = '${order_id}';
    `;

    Select(sql, (err, result) => {
      if (err) {
        console.error(err);
        res.json(JsonErrorResponse(err));
      }
      if (result != 0) {
        let data = DataModeling(result, "mr_");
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

router.post("/ifPaid", verifyJWT, (req, res) => {
  try {
    let rider_id = req.body.rider_id;
    let order_id = req.body.order_id;
    let sql = `
    SELECT
    mo_order_status 
    FROM master_order
    INNER JOIN order_riders_table ON master_order.mo_order_id = ort_order_id
    WHERE mo_order_id = '${order_id}'
    AND ort_rider_id = '${rider_id}'`;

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

// router.put("/pickupOrder", verifyJWT, (req, res) => {
//   try {
//     const { order_rider_id, pickup_image } = req.body;
//     if (!order_rider_id || !pickup_image) {
//       return res.json(JsonErrorResponse("order_rider_id and pickup_image are required"));
//     }

//     let checkQuery = `SELECT COUNT(*) AS count, ort_order_id FROM order_riders_table WHERE ort_details_rider_id = '${order_rider_id}'`;

//     Select(checkQuery, (err, result) => {
//       if (err) {
//         console.error("Error checking order_rider_id:", err);
//         return res.status(500).json(JsonErrorResponse(err));
//       }

//       if (result.length === 0 || result[0].count === 0) {
//         return res.json(JsonWarningResponse(MessageStatus.NOTEXISTORDER));
//       }

//       let order_id = result[0].ort_order_id;

//       let orderStatusQuery = `SELECT mo_order_status FROM master_order WHERE mo_order_id = '${order_id}'`;

//       Select(orderStatusQuery, (err, orderResult) => {
//         if (err) {
//           console.error("Error checking order status:", err);
//           return res.status(500).json(JsonErrorResponse(err));
//         }

//         if (orderResult.length === 0 || orderResult[0].mo_order_status !== "Rider Out") {
//           return res.json(JsonErrorResponse("Order needs to be 'Rider Out' before picking it up"));
//         }

//         let status = "Rider Pick Up";
//         let paid_date = GetCurrentDatetime();

//         let data = [];
//         let columns = [];
//         let arguments = [];

//         if (paid_date) {
//           data.push(paid_date);
//           columns.push("pick_up_time");
//         }

//         if (pickup_image) {
//           data.push(pickup_image);
//           columns.push("pickup_image");
//         }

//         if (status) {
//           data.push(status);
//           columns.push("status");
//         }

//         if (order_rider_id) {
//           data.push(order_rider_id);
//           arguments.push("details_rider_id");
//         }

//         let updateStatement = UpdateStatement(
//           "order_riders_table",
//           "ort",
//           columns,
//           arguments
//         );

//         Update(updateStatement, data, (err, result) => {
//           if (err) {
//             console.error("Error updating order:", err);
//             return res.status(500).json(JsonErrorResponse(err));
//           }
//           res.json(JsonSuccess());
//         });
//       });
//     });
//   } catch (error) {
//     console.log(error);
//     res.json(JsonErrorResponse(error));
//   }
// });

router.put("/pickupOrder", verifyJWT, (req, res) => {
  try {
    const { order_rider_id, pickup_image } = req.body;
    if (!order_rider_id || !pickup_image) {
      return res.json(JsonErrorResponse("order_rider_id and pickup_image are required"));
    }

    let checkQuery = `SELECT COUNT(*) AS count, ort_order_id FROM order_riders_table WHERE ort_details_rider_id = '${order_rider_id}'`;

    Select(checkQuery, (err, result) => {
      if (err) {
        console.error("Error checking order_rider_id:", err);
        return res.status(500).json(JsonErrorResponse(err));
      }

      if (result.length === 0 || result[0].count === 0) {
        return res.json(JsonWarningResponse(MessageStatus.NOTEXISTORDER));
      }

      let order_id = result[0].ort_order_id;

      let orderStatusQuery = `SELECT mo_order_status FROM master_order WHERE mo_order_id = '${order_id}'`;

      Select(orderStatusQuery, (err, orderResult) => {
        if (err) {
          console.error("Error checking order status:", err);
          return res.status(500).json(JsonErrorResponse(err));
        }

        if (orderResult.length === 0 || orderResult[0].mo_order_status !== "Rider Out") {
          return res.json(JsonErrorResponse("Order needs to be 'Rider Out' before picking it up"));
        }

        let status = "Rider Pick Up";
        let paid_date = GetCurrentDatetime();

        let data = [];
        let columns = [];
        let arguments = [];

        if (paid_date) {
          data.push(paid_date);
          columns.push("pick_up_time");
        }

        if (pickup_image) {
          data.push(pickup_image);
          columns.push("pickup_image");
        }

        if (status) {
          data.push(status);
          columns.push("status");
        }

        if (order_rider_id) {
          data.push(order_rider_id);
          arguments.push("details_rider_id");
        }

        let updateStatement = UpdateStatement(
          "order_riders_table",
          "ort",
          columns,
          arguments
        );

        Update(updateStatement, data, (err, result) => {
          if (err) {
            console.error("Error updating order:", err);
            return res.status(500).json(JsonErrorResponse(err));
          }

          const orderDetailsQuery = `
             SELECT 
              mo_order_id,
              mo_customer_id,
              mo_merchant_id,
              c.mc_fcm_token,
              m.mm_fcm_token
            FROM master_order mo
            JOIN master_customer c ON mo.mo_customer_id = c.mc_customer_id
            JOIN master_merchant m ON mo.mo_merchant_id = m.mm_merchant_id
            WHERE mo_order_id = '${order_id}'
          `;

          Select(orderDetailsQuery, (err, orderDetailsResult) => {
            if (err || orderDetailsResult.length === 0) {
              console.error("Error fetching order details for notifications:", err);
              return res.json(JsonSuccess("Order updated but notifications may have failed."));
            }

            const { mc_fcm_token, mm_fcm_token } = orderDetailsResult[0];

            if (mm_fcm_token) {
              const merchantMessage = {
                notification: {
                  title: "Order Picked Up",
                  body: `Order #${order_id} has been picked up by the rider.`,
                },
                token: mm_fcm_token,
              };

              admin.messaging().send(merchantMessage)
                .then(response => console.log(`✅ Merchant notified for Order #${order_id}:`, response))
                .catch(error => console.error(`❌ Error notifying merchant:`, error));
            }

            if (mc_fcm_token) {
              const customerMessage = {
                notification: {
                  title: "Your Order is on the Way!",
                  body: `Order #${order_id} has been picked up and is now on its way to you.`,
                },
                token: mc_fcm_token,
              };

              admin.messaging().send(customerMessage)
                .then(response => console.log(`✅ Customer notified for Order #${order_id}:`, response))
                .catch(error => console.error(`❌ Error notifying customer:`, error));
            }

            return res.json(JsonSuccess());
          });
        });
      });
    });
  } catch (error) {
    console.log(error);
    res.json(JsonErrorResponse(error));
  }
});

router.put("/dropOffOrder", verifyJWT, (req, res) => {
  try {
    const { order_rider_id, dropoff_image, rider_id } = req.body;
    if (!order_rider_id || !dropoff_image || !rider_id) {
      return res.json(JsonErrorResponse("order_rider_id and dropoff_image are required"));
    }

    let checkQuery = `SELECT COUNT(*) AS count FROM order_riders_table WHERE ort_details_rider_id = '${order_rider_id}'`;

    Select(checkQuery, (err, result) => {
      if (err) {
        console.error("Error checking order_rider_id:", err);
        return res.status(500).json(JsonErrorResponse(err));
      }

      if (result[0].count === 0) {
        return res.json(JsonWarningResponse(MessageStatus.NOTEXISTORDER));
      }

      let status = "Order Drop Off";
      let paid_date = GetCurrentDatetime();

      let data = [];
      let columns = [];
      let arguments = [];

      if (paid_date) {
        data.push(paid_date);
        columns.push("drop_off_time");
      }

      if (dropoff_image) {
        data.push(dropoff_image);
        columns.push("drop_off_image");
      }

      if (status) {
        data.push(status);
        columns.push("status");
      }

      if (order_rider_id) {
        data.push(order_rider_id);
        arguments.push("details_rider_id");
      }

      let updateStatement = UpdateStatement(
        "order_riders_table",
        "ort",
        columns,
        arguments
      );

      Update(updateStatement, data, (err, result) => {
        if (err) {
          console.error("Error updating order_riders_table:", err);
          return res.status(500).json(JsonErrorResponse(err));
        }

        let masterOrderUpdateQuery = `UPDATE master_order SET mo_order_status = ?, mo_rider_completed = ? WHERE mo_order_id = (SELECT ort_order_id FROM order_riders_table WHERE ort_details_rider_id = ? LIMIT 1)`;

        let masterOrderData = [status, rider_id, order_rider_id];

        Update(masterOrderUpdateQuery, masterOrderData, (err, result) => {
          if (err) {
            console.error("Error updating master_order:", err);
            return res.status(500).json(JsonErrorResponse(err));
          }
          res.json(JsonSuccess());
        });
      });
    });
  } catch (error) {
    console.log(error);
    res.json(JsonErrorResponse(error));
  }
});

router.post("/orderHistory", verifyJWT, (req, res) => {
  try {
    const { date, rider_id } = req.body;

    let sql = `
      SELECT
        ort_details_rider_id as mm_order_ride_id,
        mm_business_name as mm_merchant,
        mo_order_code as mm_order_code,
        mo_order_id as mm_order_id,
        CONCAT(mc_first_name,' ',mc_last_name) as mm_customer,
        mm_longitude as mm_merchant_lng,
        mm_latitude as mm_merchant_lat,
        ca_longitude as mm_customer_lng,
        ca_latitude as mm_customer_lat,
        ort_distance as mm_distance,
        ort_del_fee as mm_del_fee
      FROM order_riders_table
      INNER JOIN master_order ON order_riders_table.ort_order_id = mo_order_id
      INNER JOIN master_merchant ON master_order.mo_merchant_id = mm_merchant_id
      INNER JOIN customer_address ON master_order.mo_address_id = ca_address_id
      LEFT JOIN master_customer ON master_order.mo_customer_id = mc_customer_id
      WHERE DATE(ort_order_complete) = '${date}'
      AND ort_rider_id = '${rider_id}'`;

    Select(sql, (err, orderResult) => {
      if (err) {
        console.error(err);
        return res.json(JsonErrorResponse(err));
      }

      if (orderResult.length === 0) {
        return res.json(JsonDataResponse([]));
      }

      let orderData = orderResult[0];
      let orderId = orderData.mm_order_id;

      let sqldetails = `
        SELECT 
          mo.mo_order_code AS od_order_code,
          od.od_order_category,
          od.od_quantity,
          od.od_status,
          DATE_FORMAT(od.od_create_date, '%d-%m-%Y %H:%i:%s') AS od_create_date,
          COALESCE(mi.mi_item_name, mc.mc_combo_name, ms.ms_solo_name, me.me_extra_name) AS od_product_name,
          COALESCE(mi.mi_item_price, mc.mc_price, ms.ms_price, me.me_extra_price) AS od_product_price
        FROM order_details od
        INNER JOIN master_order mo ON od.od_order_id = mo.mo_order_id
        LEFT JOIN menu_item mi ON od.od_order_category = 'Item' AND od.od_product_id = mi.mi_item_id
        LEFT JOIN menu_combo mc ON od.od_order_category = 'Combo' AND od.od_product_id = mc.mc_combo_id
        LEFT JOIN menu_solo ms ON od.od_order_category = 'Solo' AND od.od_product_id = ms.ms_solo_id
        LEFT JOIN menu_extras me ON od.od_order_category = 'Extras' AND od.od_product_id = me.me_extra_id
        WHERE od.od_order_id = ${orderId}`;

      Select(sqldetails, (err, detailsResult) => {
        if (err) {
          console.error(err);
          return res.json(JsonErrorResponse(err));
        }

        orderData.orderDetails = detailsResult;
        res.json(JsonDataResponse([orderData]));
      });
    });
  } catch (error) {
    console.error(error);
    res.json(JsonErrorResponse(error));
  }
});

router.post("/riderProfile", verifyJWT, (req, res) => {
  try {
    const { rider_id } = req.body;

    let riderSql = `
      SELECT
        mr_rider_selfie,
        mls_load_name AS mr_load_station,
        mls_load_code AS mr_load_code,
        msh_hub_name AS mr_hub_station,
        msh_hub_code AS mr_hub_code,
        CONCAT(mr_first_name, ' ', mr_last_name) AS mr_full_name,
        mr_email,
        mr_gender,
        mr_license_code,
        mr_vehicle_type,
        mr_vehicle_image,
        mr_driver_license,
        mr_OR,
        mr_CR
      FROM master_rider
      LEFT JOIN master_hub_station ON mr_hub_id = msh_hub_id
      LEFT JOIN master_load_station ON mr_load_id = mls_station_id
      WHERE mr_rider_id = '${rider_id}'`;

    Select(riderSql, (err, riderResult) => {
      if (err) {
        console.error(err);
        return res.json(JsonErrorResponse(err));
      }

      if (!Array.isArray(riderResult) || riderResult.length === 0) {
        return res.json(JsonDataResponse([]));
      }

      let modeledRider = DataModeling(riderResult, "mr_");

      let merchantSql = `
        SELECT
          mm_business_name,
          mm_merchant_address,
          mm_merchant_code
        FROM master_merchant
        WHERE mm_prio_rider = '${rider_id}'`;

      Select(merchantSql, (err, merchantResult) => {
        if (err) {
          console.error(err);
          return res.json(JsonErrorResponse(err));
        }
        let modeledMerchant = DataModeling(merchantResult, "mm_");

        modeledRider[0].merchantDetails = modeledMerchant;

        return res.json(JsonDataResponse(modeledRider));
      });
    });
  } catch (error) {
    console.error(error);
    return res.json(JsonErrorResponse(error));
  }
});





//#endregion

//#region FUNCTION
function Check(sql) {
  return new Promise((resolve, reject) => {
    Select(sql, (err, result) => {
      if (err) reject(err);

      resolve(result);
    });
  });
}
//#endregion
