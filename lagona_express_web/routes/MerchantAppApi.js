const mysql = require("./repository/lagonaDb");
const axios = require("axios");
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
const { MerchantLogin, generateCode } = require("./repository/helper");
const { EncrypterString, Encrypter, DecrypterString } = require("./repository/crytography");
var router = express.Router();
const verifyJWT = require("../middleware/authenticator");
const sendMail = require("./utility/mailer");
require("dotenv").config();
const { sendNotification } = require("./controller/onesignal");
const admin = require("./controller/firebase_admin");




module.exports = router;


//#region WithOut Token Api

let GOOGLE_API_KEY = process.env._GOOGLE_MAP_API_KEY


router.post("/dashboard", (req, res) => {
  try {
    const {
      start_date,
      end_date,
      merchant_id,
    } = req.body;

    console.log(req.body,'log');
    

    let sql1 = `SELECT 
      COUNT(*) AS mo_total_orders,
      COALESCE(SUM(CASE WHEN LOWER(mo_order_status) = 'cancelled' THEN 1 ELSE 0 END), 0) AS mo_total_cancelled,
      COALESCE(SUM(CASE WHEN LOWER(mo_order_status) = 'order complete' THEN 1 ELSE 0 END), 0) AS mo_total_order_complete,
      COALESCE(SUM(mo_order_total), 0) AS mo_total_sales_amount
    FROM master_order
    WHERE DATE(mo_order_placed) BETWEEN '${start_date}' AND '${end_date}'
    AND mo_merchant_id = '${merchant_id}'`;

    let sql2 = `SELECT 
      DATE_FORMAT(mo_order_placed, '%Y-%m-%d') AS order_date,
      COUNT(*) AS total_orders
    FROM master_order
    WHERE DATE(mo_order_placed) BETWEEN '${start_date}' AND '${end_date}'
      AND mo_merchant_id = '${merchant_id}'
    GROUP BY DATE_FORMAT(mo_order_placed, '%Y-%m-%d')
    ORDER BY order_date`;

    Select(sql1, (err1, result1) => {
      if (err1) {
        console.error(err1);
        return res.json(JsonErrorResponse(err1));
      }

      console.log('SQL1 Result:', result1); 

      Select(sql2, (err2, result2) => {
        if (err2) {
          console.error(err2);
          return res.json(JsonErrorResponse(err2));
        }

        console.log('SQL2 Result:', result2); 

        let data = result1.length > 0 ? DataModeling(result1, "mo_") : [{
          mo_total_orders: 0,
          mo_total_cancelled: 0,
          mo_total_order_complete: 0,
          mo_total_sales_amount: 0,
        }];

        let barChartData = result2.length > 0 ? result2.map(row => ({
          order_date: row.order_date,  
          total_orders: row.total_orders
        })) : [];

        const response = {
          status: "success",
          data:[{
            dashboard_data: data,
            bar_chart_data: barChartData
          }]
        };

        res.json(response);
      });
    });
  } catch (error) {
    console.log(error);
    res.json(JsonErrorResponse(error));
  }
});


router.post("/merchantProfile", (req, res) => {
  try {
    let merchant_id = req.body.merchant_id;
    let sql = `SELECT
    mm_merchant_code,
    mm_business_name,
    mm_merchant_fullname,
    mm_mobile,
    mm_gcash_number,
    mm_gcash_name,
    mm_business_branch,
    CONCAT(mr_first_name,' ',mr_last_name) AS mm_rider_full_name,
    mr_rider_code as mm_rider_code,
    mm_email,
    mm_merchant_address,
    mm_latitude,
    mm_longitude,
    mm_payment_qr_code,
    mm_logo
    FROM master_merchant
    LEFT JOIN master_rider ON master_merchant.mm_prio_rider = mr_rider_id
    WHERE mm_merchant_id = '${merchant_id}'`;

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
    res.json(JsonErrorResponse(error))
  }
});

router.post("/getMerchantProfile", (req, res) => {
  try {
    let merchant_id = req.body.merchant_id;
    let sql = `SELECT 
    * ,
    DATE_FORMAT(mm_create_date, '%Y-%m-%d %H:%i:%s') as mm_create_date,
    CONCAT(mr_first_name,' ',mr_last_name) as mm_rider_name,
    mr_rider_code as mm_rider_code,
    mr_rider_selfie as mm_rider_image
    FROM master_merchant
    LEFT JOIN master_rider ON master_merchant.mm_prio_rider = mr_rider_id
    WHERE mm_merchant_id = '${merchant_id}'`;

    Select(sql, (err, result) => {
      if (err) {
        console.error(err);
        return res.json(JsonErrorResponse(err));
      }

      if (result.length > 0) {
        let data = DataModeling(result, "mm_");

        data[0].password = DecrypterString(data[0].password);

        return res.json(JsonDataResponse(data));
      } else {
        return res.json(JsonDataResponse([]));
      }
    });
  } catch (error) {
    return res.json(JsonErrorResponse(error));
  }
});

router.put("/editMerchantProfile", (req, res) => {
  try {
    const {
      buisnessName,
      buisnessBranch,
      buisnessOwner,
      merchantType,
      buisnessAddress,
      buisnessLatitude,
      buisnessLongitude,
      buisnessPhone,
      buisnessGcash,
      buisnessGcashName,
      buisnessEmail,
      buisnessUsername,
      buisnessPassword,
      businessLogo,
      base64StringQr
    } = req.body;

    let merchant_id = req.body.merchant_id;
    let encryptPassword = EncrypterString(buisnessPassword)

    let data = [];
    let columns = [];
    let arguments = []

    if (merchantType) {
      data.push(merchantType);
      columns.push("merchant_type");
    }

    if (buisnessOwner) {
      data.push(buisnessOwner);
      columns.push("merchant_fullname");
    }


    if (buisnessName) {
      data.push(buisnessName);
      columns.push("business_name");
    }


    if (buisnessBranch) {
      data.push(buisnessBranch);
      columns.push("business_branch");
    }

    if (buisnessAddress) {
      data.push(buisnessAddress);
      columns.push("merchant_address");
    }

    if (buisnessLatitude) {
      data.push(buisnessLatitude);
      columns.push("latitude");
    }

    if (buisnessLongitude) {
      data.push(buisnessLongitude);
      columns.push("longitude");
    }

    if (buisnessPhone) {
      data.push(buisnessPhone);
      columns.push("mobile");
    }

    if (buisnessGcash) {
      data.push(buisnessGcash);
      columns.push("gcash_number");
    }

    if (buisnessGcashName) {
      data.push(buisnessGcashName);
      columns.push("gcash_name");
    }

    if (buisnessEmail) {
      data.push(buisnessEmail);
      columns.push("email");
    }

    if (buisnessUsername) {
      data.push(buisnessUsername);
      columns.push("username");
    }

    if (encryptPassword) {
      data.push(encryptPassword);
      columns.push("password");
    }

    if (businessLogo) {
      data.push(businessLogo);
      columns.push("logo");
    }

    if (base64StringQr) {
      data.push(base64StringQr);
      columns.push("payment_qr_code");
    }


    if (merchant_id) {
      data.push(merchant_id);
      arguments.push("merchant_id");
    }

    let updateStatement = UpdateStatement(
      "master_merchant",
      "mm",
      columns,
      arguments
    );
    let checkStatement = SelectStatement(
      "select * from master_merchant where mm_username = ? and mm_password = ?",
      [buisnessUsername, encryptPassword]
    );

    Check(checkStatement)
      .then((result) => {
        if (result != 0) {
          return res.json(JsonWarningResponse(MessageStatus.EXIST));
        } else {
          Update(updateStatement, data, (err, result) => {
            if (err) console.error("Error: ", err);
            res.json(JsonSuccess());
          });
        }
      })
      .catch((error) => {
        console.log(error);
        res.json(JsonErrorResponse(error));
      });
  } catch (error) {
    console.log(error);
    res.json(JsonErrorResponse(error));
  }
});

router.post("/merchantSignUp", async (req, res) => {
  try {
    let merchant_code = generateCode(10);
    let create_date = GetCurrentDatetime();
    let status = "Inactive";
    const {
      merchant_type,
      merchant_owner,
      business_name,
      business_branch,
      logo,
      mobile,
      email,
      username,
      password,
      merchant_address,
      merchant_geo_code,
      latitude,
      longitude,
      payment_qr_code,
    } = req.body;

    let encrypted = EncrypterString(password);
    let otp = generateCode(5);

    let sql = InsertStatement("master_merchant", "mm", [
      "merchant_type",
      "merchant_code",
      "merchant_fullname",
      "business_name",
      "business_branch",
      "merchant_address",
      "merchant_geo_code",
      "latitude",
      "longitude",
      "mobile",
      "email",
      "username",
      "password",
      "merchant_otp",
      "logo",
      "payment_qr_code",
      "status",
      "create_by",
      "create_date",
    ]);

    let data = [
      [
        merchant_type,
        merchant_code,
        merchant_owner,
        business_name,
        business_branch,
        merchant_address,
        merchant_geo_code,
        latitude,
        longitude,
        mobile,
        email,
        username,
        encrypted,
        otp,
        logo,
        payment_qr_code,
        status,
        merchant_owner,
        create_date,
      ],
    ];

    let checkEmail = SelectStatement(
      "SELECT * FROM master_merchant WHERE mm_email = ?",
      [email]
    );

    let checkStatement = SelectStatement(
      "select * from master_merchant where mm_business_name=? and mm_business_branch=? and mm_merchant_type=?",
      [business_name, business_branch, merchant_type]
    );

    Check(checkEmail)
      .then((result1) => {
        if (result1.length > 0) {
          return Promise.reject(
            JsonWarningResponse(MessageStatus.EXIST, MessageStatus.EXISTEMAIL)
          );
        }
        return Check(checkStatement);
      })
      .then((result2) => {
        if (result2.length > 0) {
          return Promise.reject(
            JsonWarningResponse(
              MessageStatus.EXIST,
              MessageStatus.EXISTMERCHANT
            )
          );
        }
        InsertTable(sql, data, async (err, result) => {
          if (err) {
            console.log(err);
            return res.json(JsonErrorResponse(err));
          }
          try {
            await sendMail(
              email,
              "Congratulations! you are one step closer to becoming a merchant",
              `Your OTP code is: ${otp}`
            );
            console.log("OTP sent to email: " + email);
          } catch (error) {
            console.error("Error sending OTP email:", error);
          }

          res.json(JsonSuccess());
        });
      })
      .catch((error) => {
        console.log(error);
        return res.json(error);
      });
  } catch (error) {
    console.log(error);
    res.json(JsonErrorResponse(error));
  }
});

router.post("/verifyOtpMerchant", async (req, res) => {
  try {
    const { email, otp } = req.body;
    let status = "Active";

    let checkStatement = SelectStatement(
      "SELECT * FROM master_merchant WHERE mm_email = ? AND mm_merchant_otp = ?",
      [email, otp]
    );

    let result = await Check(checkStatement);

    if (result.length === 0) {
      return res.json(JsonWarningResponse("Invalid OTP or email"));
    }

    let data = [];
    let columns = [];
    let arguments = [];

    if (status) {
      data.push(status);
      columns.push("status");
    }

    if (email) {
      data.push(email);
      arguments.push("email");
    }

    let updateStatement = UpdateStatement(
      "master_merchant",
      "mm",
      columns,
      arguments
    );

    Update(updateStatement, data, (err, result) => {
      if (err) console.error("Error: ", err);
      res.json(JsonDataResponse("Your account has been activated"));
    });
  } catch (error) {
    console.error(error);
    res.json(JsonErrorResponse(error));
  }
});

router.post("/loginMerchant", (req, res) => {
  try {
    const { username, password, fcm_token } = req.body;
    let role_type = "Merchant";

    Encrypter(password, (err, encrypted) => {
      if (err) return console.error("Error: ", err);

      let sql = `SELECT
        mm_merchant_id as merchant_id,
        mm_merchant_code as merchant_code,
        mm_merchant_fullname as fullname,
        mm_business_name as business_name,
        mm_status as status,
        mm_logo as image
        FROM master_merchant
        WHERE mm_username = '${username}' AND mm_password = '${encrypted}'`;

      mysql.mysqlQueryPromise(sql)
        .then(async (result) => {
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

          let data = MerchantLogin(result);

          data.forEach((user) => {
            const token = jwt.sign(
              {
                merchant_id: user.merchant_id,
                fullname: user.fullname,
                role_type: user.role_type,
              },
              process.env._SECRET_KEY
            );
            const encryptedToken = EncrypterString(token, {});
            req.session.jwt = encryptedToken;
            req.session.merchant_id = user.merchant_id;
            req.session.merchant_code = user.merchant_code;
            req.session.fullname = user.fullname;
            req.session.business_name = user.business_name;
            req.session.role_type = user.role_type;
            req.session.status = user.status;
            req.session.image = user.image;
            user.token = token;
          });

          const merchantId = result[0].merchant_id;

          let tokenData = [];
          let columns = [];
          let arguments = [];

          if (fcm_token) {
            tokenData.push(fcm_token);
            columns.push("fcm_token");
          }

          if (merchantId) {
            tokenData.push(merchantId);
            arguments.push("merchant_id");
          }

          let updateStatement = UpdateStatement(
            "master_merchant",
            "mm",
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
          console.log(error);
          return res.json({ msg: "error", data: error });
        });
    });
  } catch (error) {
    res.json({ msg: "error", data: error });
  }
});

// router.post("/loginMerchant", (req, res) => {
//   try {
//     const { username, password } = req.body;
//     let role_type = "Merchant";

//     Encrypter(password, (err, encrypted) => {
//       if (err) return console.error("Error: ", err);

//       let sql = `SELECT
//         mm_merchant_id as merchant_id,
//         mm_merchant_code as merchant_code,
//         mm_merchant_fullname as fullname,
//         mm_status as status,
//         mm_logo as image
//         FROM master_merchant
//         WHERE mm_username = '${username}'
//         AND mm_password = '${encrypted}'`;

//       console.log(sql);

//       mysql.mysqlQueryPromise(sql)
//         .then((result) => {
//           if (result.length === 0) {
//             return res.json({ msg: "incorrect" });
//           }

//           const user = result[0];

//           if (user.status !== "Active") {
//             return res.json({ msg: "inactive" });
//           }

//           result.forEach((row) => {
//             row.role_type = role_type;
//           });

//           let data = MerchantLogin(result);

//           data.forEach((user) => {
//             const token = jwt.sign(
//               {
//                 merchant_id: user.merchant_id,
//                 fullname: user.fullname,
//                 role_type: user.role_type,
//               },
//               process.env._SECRET_KEY
//             );
//             const encryptedToken = EncrypterString(token, {});
//             req.session.jwt = encryptedToken;
//             req.session.merchant_id = user.merchant_id;
//             req.session.merchant_code = user.merchant_code;
//             req.session.fullname = user.fullname;
//             req.session.role_type = user.role_type;
//             req.session.status = user.status;
//             req.session.image = user.image;
//             user.token = token;
//           });

//           console.log(data);

//           return res.json({ msg: "success", data: data });
//         })
//         .catch((error) => {
//           console.log(error);
//           return res.json({ msg: "error", data: error });
//         });
//     });
//   } catch (error) {
//     res.json({ msg: "error", data: error });
//   }
// });

// router.post("/getPendingOrders", (req, res) => {
//   try {
//     let merchant_id = req.body.merchant_id;
//     let sql = `
//     SELECT * ,
//     CONCAT(mc_first_name,' ',mc_last_name) as fullname
//     FROM master_order
//     INNER JOIN master_customer ON master_order.mo_customer_id = mc_customer_id
//     WHERE mo_merchant_id = '${merchant_id}'
//     AND mo_order_status IN ('Pending','To Be Paid')`;

//     Select(sql, (err, result) => {
//       if (err) {
//         console.error(err);
//         return res.json(JsonErrorResponse(err));
//       }

//       if (result.length > 0) {
//         let data = result.map(order => {
//           return {
//             order_id: order.mo_order_id,
//             order_code: order.mo_order_code,
//             merchant_id: order.mo_merchant_id,
//             customer_id: order.mo_customer_id,
//             order_type: order.mo_order_type,
//             order_type_charge: order.mo_order_type_charge,
//             order_details: order.mo_order_details ? JSON.parse(order.mo_order_details) : [],
//             order_note: order.mo_order_note,
//             delivery_fee: order.mo_delivery_fee,
//             order_fee: order.mo_order_fee,
//             lagona_fee: order.mo_lagona_fee,
//             order_total: order.mo_order_total,
//             order_status: order.mo_order_status,
//             estimated_time: order.mo_estimated_time,
//             rider_completed: order.mo_rider_completed,
//             payment_screenshots: order.mo_payment_screenshots,
//             paid_date: order.mo_paid_date,
//             approved_paid_date: order.mo_approved_paid_date,
//             address_id: order.mo_address_id,
//             mc_customer_id: order.mc_customer_id,
//             mc_first_name: order.mc_first_name,
//             mc_middle_name: order.mc_middle_name,
//             mc_last_name: order.mc_last_name,
//             mc_valid_id: order.mc_valid_id,
//             mc_email: order.mc_email,
//             mc_mobile: order.mc_mobile,
//             mc_create_date: order.mc_create_date,
//             mc_status: order.mc_status,
//             fullname: order.fullname
//           };
//         });

//         res.json(JsonDataResponse(data));
//       } else {
//         res.json(JsonDataResponse([]));
//       }
//     });
//   } catch (error) {
//     console.log(error);
//     res.json(JsonErrorResponse(error));
//   }
// });


router.post("/getPendingOrders", (req, res) => {
  try {
    let merchant_id = req.body.merchant_id;
    let sql = `
      SELECT 
        mo.*, 
        CONCAT(mc.mc_first_name, ' ', mc.mc_last_name) AS fullname,
        CASE 
          WHEN ort.ort_status = 'Rider Accepted' THEN 1 
          ELSE 0 
        END AS has_rider
      FROM master_order mo
      INNER JOIN master_customer mc ON mo.mo_customer_id = mc.mc_customer_id
      LEFT JOIN order_riders_table ort 
        ON mo.mo_order_id = ort.ort_order_id 
        AND ort.ort_status = 'Rider Accepted'
      WHERE mo.mo_merchant_id = '${merchant_id}'
      AND mo.mo_order_status = 'Pending'`;

    Select(sql, (err, result) => {
      if (err) {
        console.error(err);
        return res.json(JsonErrorResponse(err));
      }

      if (result.length > 0) {
        let data = result.map(order => ({
          order_id: order.mo_order_id,
          order_code: order.mo_order_code,
          merchant_id: order.mo_merchant_id,
          customer_id: order.mo_customer_id,
          order_type: order.mo_order_type,
          order_type_charge: order.mo_order_type_charge,
          order_details: order.mo_order_details ? JSON.parse(order.mo_order_details) : [],
          order_note: order.mo_order_note,
          delivery_fee: order.mo_delivery_fee,
          order_fee: order.mo_order_fee,
          lagona_fee: order.mo_lagona_fee,
          order_total: order.mo_order_total,
          order_status: order.mo_order_status,
          estimated_time: order.mo_estimated_time,
          rider_completed: order.mo_rider_completed,
          payment_screenshots: order.mo_payment_screenshots,
          paid_date: order.mo_paid_date,
          approved_paid_date: order.mo_approved_paid_date,
          address_id: order.mo_address_id,
          mc_customer_id: order.mc_customer_id,
          mc_first_name: order.mc_first_name,
          mc_middle_name: order.mc_middle_name,
          mc_last_name: order.mc_last_name,
          mc_valid_id: order.mc_valid_id,
          mc_email: order.mc_email,
          mc_mobile: order.mc_mobile,
          mc_create_date: order.mc_create_date,
          mc_status: order.mc_status,
          fullname: order.fullname,
          has_rider: order.has_rider
        }));

        res.json(JsonDataResponse(data));
      } else {
        res.json(JsonDataResponse([]));
      }
    });
  } catch (error) {
    console.log(error);
    res.json(JsonErrorResponse(error));
  }
});

router.post("/loadToApproved", (req, res) => {
  try {
    let merchant_id = req.body.merchant_id;
    let sql = `
    SELECT *,
    CONCAT(mc_first_name,' ',mc_last_name) as mo_fullname
    FROM master_order
    INNER JOIN master_customer ON master_order.mo_customer_id = mc_customer_id
    WHERE mo_merchant_id = '${merchant_id}'
    AND mo_order_status = 'To Approved'`;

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

router.post("/loadToOut", (req, res) => {
  try {
    let merchant_id = req.body.merchant_id;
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

router.post("/loadComplete", (req, res) => {
  try {
    let merchant_id = req.body.merchant_id;
    let sql = `
    SELECT *,
    CONCAT(mc_first_name,' ',mc_last_name) as mo_fullname
    FROM master_order
    INNER JOIN master_customer ON master_order.mo_customer_id = mc_customer_id
    WHERE mo_merchant_id = '${merchant_id}'
    AND mo_order_status = 'Order Complete'`;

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

router.post("/viewOrderDetails", (req, res) => {
  try {
    let order_id = req.body.order_id;
    let sql = `SELECT 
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
    WHERE od_order_id = '${order_id}'`;
    Select(sql, (err, result) => {
      if (err) {
        console.error(err);
        res.json(JsonErrorResponse(err));
      }
      console.log(result);
      if (result != 0) {
        let data = DataModeling(result, "od_");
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

router.post("/findRider", async (req, res) => {
  try {
    const orderId = req.body.order_id;
    if (!orderId) return res.status(400).json(JsonErrorResponse("Order ID is required"));

    const customerQuery = `
      SELECT ca.ca_latitude, ca.ca_longitude, mo.mo_merchant_id
      FROM master_order mo
      INNER JOIN customer_address ca ON mo.mo_address_id = ca.ca_address_id
      WHERE mo.mo_order_id = '${orderId}'
    `;

    Select(customerQuery, async (err, customerResult) => {
      if (err) return res.status(500).json(JsonErrorResponse(err));
      if (customerResult.length === 0) return res.status(404).json(JsonErrorResponse("Customer address not found"));

      const { ca_latitude, ca_longitude, mo_merchant_id } = customerResult[0];

      const merchantQuery = `
        SELECT mm_latitude, mm_longitude, mm_prio_rider
        FROM master_merchant
        WHERE mm_merchant_id = '${mo_merchant_id}'
      `;

      Select(merchantQuery, async (err, merchantResult) => {
        if (err) return res.status(500).json(JsonErrorResponse(err));
        if (merchantResult.length === 0) return res.status(404).json(JsonErrorResponse("Merchant not found"));

        const { mm_latitude, mm_longitude, mm_prio_rider } = merchantResult[0];

        const origin = `${mm_latitude},${mm_longitude}`;
        const destination = `${ca_latitude},${ca_longitude}`;

        const googleData = await getGoogleDistanceAndFee(origin, destination);
        if (googleData.error) return res.status(500).json(JsonErrorResponse(googleData.error));

        const { distanceKm, estimatedTime, deliveryFee } = googleData;

        const riderQuery = `
          SELECT mr_rider_id, CONCAT(mr_first_name, ' ', mr_last_name) AS mr_fullname, 
                 mr_rider_selfie, mr_rider_code, mr_latitude, mr_longitude, mr_budget
          FROM master_rider
          WHERE mr_rider_status = 'Available' AND mr_rider_id = '${mm_prio_rider}'
        `;

        Select(riderQuery, (err, riderResult) => {
          if (err) return res.status(500).json(JsonErrorResponse(err));

          function findEligibleRider() {
            const fallbackRiderQuery = `
              SELECT mr_rider_id, CONCAT(mr_first_name, ' ', mr_last_name) AS mr_fullname, 
                     mr_rider_selfie, mr_rider_code, mr_latitude, mr_longitude, mr_budget
              FROM master_rider
              WHERE mr_rider_status = 'Available'
              ORDER BY RAND()
            `;

            Select(fallbackRiderQuery, (err, fallbackRiderResult) => {
              if (err) return res.status(500).json(JsonErrorResponse(err));
              if (fallbackRiderResult.length === 0) return res.status(404).json(JsonErrorResponse("No available riders found"));

              for (let rider of fallbackRiderResult) {
                const feePercentage = deliveryFee * 0.15;
                if (feePercentage < parseFloat(rider.mr_budget)) {
                  return res.json(
                    JsonDataResponse({
                      rider_id: rider.mr_rider_id,
                      fullname: rider.mr_fullname,
                      image: rider.mr_rider_selfie,
                      rider_code: rider.mr_rider_code,
                      distance: distanceKm,
                      estimated_time: `${estimatedTime} mins`,
                      delivery_fee: deliveryFee,
                    })
                  );
                }
              }
              return res.status(404).json(JsonErrorResponse("No eligible riders found within budget"));
            });
          }

          if (riderResult.length === 0) return findEligibleRider();

          const priorityRider = riderResult[0];
          const feePercentage = deliveryFee * 0.15;

          if (feePercentage < parseFloat(priorityRider.mr_budget)) {
            return res.json(
              JsonDataResponse({
                rider_id: priorityRider.mr_rider_id,
                fullname: priorityRider.mr_fullname,
                image: priorityRider.mr_rider_selfie,
                rider_code: priorityRider.mr_rider_code,
                distance: distanceKm,
                estimated_time: `${estimatedTime} mins`,
                delivery_fee: deliveryFee,
              })
            );
          } else {
            findEligibleRider();
          }
        });
      });
    });
  } catch (error) {
    console.error(error);
    res.status(500).json(JsonErrorResponse("Internal server error"));
  }
});

router.post("/assignRider", (req, res) => {
  try {
    const { order_id, rider_id, delivery_fee, distance } = req.body;

    if (!order_id || !rider_id || !delivery_fee || !distance) {
      return res.status(400).json(JsonErrorResponse("All fields are required"));
    }

    const sanitizedDeliveryFee = parseFloat(
      delivery_fee.replace(/[^\d.-]/g, "")
    );

    if (isNaN(sanitizedDeliveryFee)) {
      return res.status(400).json(JsonErrorResponse("Invalid delivery fee"));
    }

    let order_take = GetCurrentDatetime();
    let status = "Pending";

    let sql = InsertStatement("order_riders_table", "ort", [
      "order_id",
      "rider_id",
      "status",
      "take_order_time",
      "distance",
      "del_fee",
    ]);

    let data = [[order_id, rider_id, status, order_take, distance, sanitizedDeliveryFee]];

    let checkStatement = SelectStatement(
      "select * from order_riders_table where ort_order_id=? and ort_rider_id=?",
      [order_id, rider_id]
    );

    Check(checkStatement)
      .then((result) => {
        if (result != 0) {
          return res.json(JsonWarningResponse(MessageStatus.EXIST));
        } else {
          InsertTable(sql, data, (err, result) => {
            if (err) {
              console.log(err);
              return res.json(JsonErrorResponse(err));
            }
            res.json(JsonSuccess());
          });
        }
      })
      .catch((err) => {
        console.log(err);
        res.json(JsonErrorResponse(err));
      });
  } catch (error) {
    console.log(error);
    res.json(JsonErrorResponse(error));
  }
});

router.post("/findAssignRider", async (req, res) => {
  try {
    const { order_id } = req.body;
    if (!order_id) return res.status(400).json(JsonErrorResponse("Order ID is required"));

    const customerQuery = `
      SELECT ca.ca_latitude, ca.ca_longitude, mo.mo_merchant_id
      FROM master_order mo
      INNER JOIN customer_address ca ON mo.mo_address_id = ca.ca_address_id
      WHERE mo.mo_order_id = '${order_id}'
    `;

    Select(customerQuery, async (err, customerResult) => {
      if (err) return res.status(500).json(JsonErrorResponse(err));
      if (customerResult.length === 0) return res.status(404).json(JsonErrorResponse("Customer address not found"));

      const { ca_latitude, ca_longitude, mo_merchant_id } = customerResult[0];

      const merchantQuery = `
        SELECT mm_latitude, mm_longitude, mm_prio_rider
        FROM master_merchant
        WHERE mm_merchant_id = '${mo_merchant_id}'
      `;

      Select(merchantQuery, async (err, merchantResult) => {
        if (err) return res.status(500).json(JsonErrorResponse(err));
        if (merchantResult.length === 0) return res.status(404).json(JsonErrorResponse("Merchant not found"));

        const { mm_latitude, mm_longitude, mm_prio_rider } = merchantResult[0];

        const origin = `${mm_latitude},${mm_longitude}`;
        const destination = `${ca_latitude},${ca_longitude}`;

        const googleData = await getGoogleDistanceAndFee(origin, destination);
        if (googleData.error) return res.status(500).json(JsonErrorResponse(googleData.error));

        const { distanceKm, estimatedTime, deliveryFee } = googleData;
        const feePercentage = deliveryFee * 0.15;

        const riderQuery = `
          SELECT mr_rider_id, CONCAT(mr_first_name, ' ', mr_last_name) AS mr_fullname, 
                 mr_rider_selfie, mr_rider_code, mr_latitude, mr_longitude, mr_budget
          FROM master_rider
          WHERE mr_rider_status = 'Available' AND mr_rider_id = '${mm_prio_rider}'
        `;

        Select(riderQuery, (err, riderResult) => {
          if (err) return res.status(500).json(JsonErrorResponse(err));

          function findEligibleRider() {
            const fallbackRiderQuery = `
              SELECT mr_rider_id, CONCAT(mr_first_name, ' ', mr_last_name) AS mr_fullname, 
                     mr_rider_selfie, mr_rider_code, mr_latitude, mr_longitude, mr_budget
              FROM master_rider
              WHERE mr_rider_status = 'Available'
              ORDER BY RAND()
            `;

            Select(fallbackRiderQuery, (err, fallbackRiderResult) => {
              if (err) return res.status(500).json(JsonErrorResponse(err));
              if (fallbackRiderResult.length === 0) return res.status(404).json(JsonErrorResponse("No available riders found"));

              for (let rider of fallbackRiderResult) {
                if (feePercentage < parseFloat(rider.mr_budget)) {
                  return assignRiderToOrder(rider);
                }
              }
              return res.status(404).json(JsonErrorResponse("No eligible riders found within budget"));
            });
          }

          function assignRiderToOrder(rider) {
            const { mr_rider_id, mr_fullname, mr_rider_selfie, mr_rider_code } = rider;

            let order_take = GetCurrentDatetime();
            let status = "Pending";
            let sanitizedDeliveryFee = parseFloat(deliveryFee.toString().replace(/[^\d.-]/g, ""));

            let sql = InsertStatement("order_riders_table", "ort", [
              "order_id",
              "rider_id",
              "status",
              "take_order_time",
              "distance",
              "del_fee",
            ]);

            let data = [[order_id, mr_rider_id, status, order_take, distanceKm, sanitizedDeliveryFee]];

            let checkStatement = SelectStatement(
              "SELECT * FROM order_riders_table WHERE ort_order_id=? AND ort_rider_id=? AND ort_status=?",
              [order_id, mr_rider_id, status]
            );

            Check(checkStatement)
              .then((result) => {
                if (result != 0) {
                  return res.json(JsonWarningResponse("Rider already assigned to this order"));
                } else {
                  InsertTable(sql, data, (err, result) => {
                    if (err) {
                      console.log(err);
                      return res.json(JsonErrorResponse(err));
                    }

                    let sql = `SELECT mr_fcm_token FROM master_rider WHERE mr_rider_id = '${mr_rider_id}'`;
                    Select(sql, (err, result) => {
                      if (err) {
                        console.error(err);
                        return res.json(JsonErrorResponse(err));
                      }

                      const riderFcmToken = result[0]?.mr_fcm_token;
                      console.log(riderFcmToken);

                      if (riderFcmToken) {
                        const message = {
                          notification: {
                            title: "Its Time to deliver!",
                            body: `Order #${order_id} has been placed!`,
                          },
                          token: riderFcmToken,
                        };

                        admin.messaging().send(message)
                          .then(response => console.log(`✅ Notification sent for Order #${order_id}:`, response))
                          .catch(error => console.error(`❌ Error sending notification for Order #${order_id}:`, error));
                      }
                    });

                    res.json(JsonDataResponse({
                      rider_id: mr_rider_id,
                      fullname: mr_fullname,
                      image: mr_rider_selfie,
                      rider_code: mr_rider_code,
                      distance: distanceKm,
                      estimated_time: `${estimatedTime} mins`,
                      delivery_fee: deliveryFee,
                      status: "Assigned",
                    }));
                  });
                }
              })
              .catch((err) => {
                console.log(err);
                res.json(JsonErrorResponse(err));
              });
          }

          if (riderResult.length === 0) {
            findEligibleRider();
          } else {
            const priorityRider = riderResult[0];
            if (feePercentage < parseFloat(priorityRider.mr_budget)) {
              assignRiderToOrder(priorityRider);
            } else {
              findEligibleRider();
            }
          }
        });
      });
    });
  } catch (error) {
    console.error(error);
    res.status(500).json(JsonErrorResponse("Internal server error"));
  }
});

router.post("/viewOderReadyToPay", (req, res) => {
  try {
    let order_id = req.body.order_id;
    let sql = `SELECT 
    mr_rider_code,
    mr_rider_selfie,
    CONCAT(mr_first_name, ' ', mr_last_name) AS mr_fullname,
    mo.mo_order_total as mr_order_total
    FROM order_riders_table
    INNER JOIN master_rider ON order_riders_table.ort_rider_id = mr_rider_id
    INNER JOIN master_order AS mo ON order_riders_table.ort_order_id = mo.mo_order_id
    WHERE ort_order_id = '${order_id}'
    AND ort_status = 'Rider Accepted'`;

    Select(sql, (err, result) => {
      if (err) {
        console.error(err);
        return res.json(JsonErrorResponse(err));
      }
      if (result.length > 0) {
        let data = DataModeling(result, "mr_");
        return res.json(JsonDataResponse(data));
      } else {
        return res.json(JsonDataResponse([]));
      }
    });
  } catch (error) {
    console.log(error);
    return res.json(JsonErrorResponse(error));
  }
});

router.put("/sendPaidNotif", (req, res) => {
  try {
    let orderplaced = GetCurrentDatetime();
    const {
      order_id,
    } = req.body;
    let orderstatus = 'To Be Paid';
    let paymentstatus = 'Payment Waiting';
    let paymenttype = 'PaBili';


    let sql = InsertStatement("payment_buffer", "pb", [
      "payment_type",
      "order_id",
      "order_placed",
      "status",
    ]);

    let data = [
      [
        paymenttype,
        order_id,
        orderplaced,
        paymentstatus
      ],
    ];

    let checkStatement = SelectStatement(
      "select * from payment_buffer where pb_order_id=? and pb_status=?",
      [order_id, paymentstatus]
    );

    Check(checkStatement)
      .then((result) => {
        if (result != 0) {
          return res.json(JsonWarningResponse(MessageStatus.EXIST));
        } else {
          InsertTable(sql, data, (err, result) => {
            if (err) {
              console.log(err);
              return res.json(JsonErrorResponse(err));
            }

            let data = [];
            let columns = [];
            let arguments = []

            if (orderstatus) {
              data.push(orderstatus);
              columns.push("order_status");
            }

            if (order_id) {
              data.push(order_id);
              arguments.push("order_id");
            }

            let updateStatement = UpdateStatement(
              "master_order",
              "mo",
              columns,
              arguments
            );

            Update(updateStatement, data, (err, result) => {
              if (err) console.error("Error: ", err);

              let sql = `SELECT 
              mc_fcm_token
              FROM master_order 
              RIGHT JOIN master_customer ON master_order.mo_customer_id = mc_customer_id  
              WHERE mo_order_id = '${order_id}'`;
              Select(sql, (err, result) => {
                if (err) {
                  console.error(err);
                  return res.json(JsonErrorResponse(err));
                }

                const customerFcmToken = result[0]?.mc_fcm_token;
                console.log(customerFcmToken);

                if (customerFcmToken) {
                  const message = {
                    notification: {
                      title: "Payment Needed!",
                      body: "Your order is now ready for payment. Please complete the payment promptly to avoid cancellation."
                    },
                    token: customerFcmToken,
                  };

                  admin.messaging().send(message)
                    .then(response => console.log(`✅ Notification sent for Order #${order_id}:`, response))
                    .catch(error => console.error(`❌ Error sending notification for Order #${order_id}:`, error));
                }
                res.json(JsonSuccess());
              });
            });
          });
        }
      })
      .catch((err) => {
        console.log(err);
        res.json(JsonErrorResponse(err));
      });
  } catch (error) {
    console.log(error);
    res.json(JsonErrorResponse(error));
  }
});

// router.put("/approvePayment", (req, res) => {
//   try {
//     const {
//       order_id,
//     } = req.body;
//     let status = "Paid";
//     let paid_date = GetCurrentDatetime();

//     let data = [];
//     let columns = [];
//     let arguments = [];

//     if (paid_date) {
//       data.push(paid_date);
//       columns.push("approved_paid_date");
//     }

//     if (status) {
//       data.push(status);
//       columns.push("order_status");
//     }

//     if (order_id) {
//       data.push(order_id);
//       arguments.push("order_id");
//     }

//     let updateStatement = UpdateStatement(
//       "master_order",
//       "mo",
//       columns,
//       arguments
//     );

//     Update(updateStatement, data, (err, result) => {
//       if (err) console.error("Error: ", err);
//       res.json(JsonSuccess());
//     });
//   } catch (error) {
//     console.log(error);
//     res.json(JsonErrorResponse(error));
//   }
// });

router.put("/approvePayment", (req, res) => {
  try {
    const { order_id } = req.body;
    let status = "Paid";
    let paid_date = GetCurrentDatetime();

    let data = [];
    let columns = [];
    let arguments = [];

    if (paid_date) {
      data.push(paid_date);
      columns.push("approved_paid_date");
    }

    if (status) {
      data.push(status);
      columns.push("order_status");
    }

    if (order_id) {
      data.push(order_id);
      arguments.push("order_id");
    }

    let updateStatement = UpdateStatement(
      "master_order",
      "mo",
      columns,
      arguments
    );

    Update(updateStatement, data, (err, result) => {
      if (err) {
        console.error("Error updating order status:", err);
        return res.json(JsonErrorResponse(err));
      }
      const notifyCustomerQuery = `
        SELECT 
          mo_order_id,
          mo_customer_id,
          c.mc_fcm_token
        FROM master_order mo
        JOIN master_customer c ON mo.mo_customer_id = c.mc_customer_id
        WHERE mo_order_id = '${order_id}'`;

      Select(notifyCustomerQuery, (err, notifyResult) => {
        if (err || notifyResult.length === 0) {
          console.error("Error fetching customer info for notification:", err);
          return res.json(JsonSuccess("Order marked as paid, but customer notification failed."));
        }

        const { mc_fcm_token } = notifyResult[0];

        if (mc_fcm_token) {
          const message = {
            notification: {
              title: "Payment Confirmed!",
              body: `Thank you! Your payment for Order #${order_id} has been confirmed.`,
            },
            token: mc_fcm_token,
          };

          admin.messaging().send(message)
            .then(response => {
              console.log(`✅ Notification sent to customer for Order #${order_id}:`, response);
              return res.json(JsonSuccess());
            })
            .catch(error => {
              console.error(`❌ Error sending notification to customer:`, error);
              return res.json(JsonSuccess("Payment approved, but notification failed to send."));
            });
        } else {
          console.warn(`⚠️ No FCM token found for customer of Order #${order_id}`);
          return res.json(JsonSuccess("Payment approved, but customer has no FCM token."));
        }
      });
    });
  } catch (error) {
    console.log(error);
    res.json(JsonErrorResponse(error));
  }
});

router.put("/declinedPayment", (req, res) => {
  try {
    const { order_id } = req.body;
    let status = "Cancelled";
    let paid_date = GetCurrentDatetime();

    let data = [];
    let columns = [];
    let arguments = [];

    if (paid_date) {
      data.push(paid_date);
      columns.push("approved_paid_date");
    }

    if (status) {
      data.push(status);
      columns.push("order_status");
    }

    if (order_id) {
      data.push(order_id);
      arguments.push("order_id");
    }

    let updateStatement = UpdateStatement(
      "master_order",
      "mo",
      columns,
      arguments
    );

    Update(updateStatement, data, (err, result) => {
      if (err) {
        console.error("Error updating order status:", err);
        return res.json(JsonErrorResponse(err));
      }
      const notifyCustomerQuery = `
        SELECT 
          mo_order_id,
          mo_customer_id,
          c.mc_fcm_token
        FROM master_order mo
        JOIN master_customer c ON mo.mo_customer_id = c.mc_customer_id
        WHERE mo_order_id = '${order_id}'`;

      Select(notifyCustomerQuery, (err, notifyResult) => {
        if (err || notifyResult.length === 0) {
          console.error("Error fetching customer info for notification:", err);
          return res.json(JsonSuccess("Order marked as paid, but customer notification failed."));
        }

        const { mc_fcm_token } = notifyResult[0];

        if (mc_fcm_token) {
          const message = {
            notification: {
              title: "Payment Confirmed!",
              body: `Thank you! Your payment for Order #${order_id} has been confirmed.`,
            },
            token: mc_fcm_token,
          };

          admin.messaging().send(message)
            .then(response => {
              console.log(`✅ Notification sent to customer for Order #${order_id}:`, response);
              return res.json(JsonSuccess());
            })
            .catch(error => {
              console.error(`❌ Error sending notification to customer:`, error);
              return res.json(JsonSuccess("Payment approved, but notification failed to send."));
            });
        } else {
          console.warn(`⚠️ No FCM token found for customer of Order #${order_id}`);
          return res.json(JsonSuccess("Payment approved, but customer has no FCM token."));
        }
      });
    });
  } catch (error) {
    console.log(error);
    res.json(JsonErrorResponse(error));
  }
});

router.post("/getPayment", (req, res) => {
  try {
    let order_id = req.body.order_id;
    let sql = `SELECT
    CONCAT(mc_first_name,' ',mc_last_name) as mo_fullname,
    mo_payment_screenshots,
    DATE_FORMAT(mo_paid_date, '%Y-%m-%d %H:%i:%s') as mo_paid_date
    FROM master_order
    INNER JOIN master_customer ON master_order.mo_customer_id = mc_customer_id
    WHERE mo_order_id = '${order_id}'`;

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
    res.json(JsonErrorResponse(error))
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

        return res.json(JsonDataResponse([orderData[0]]));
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
      let deductionAmount = (15 / 100) * del_fee; // 15% of ort_del_fee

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

router.post("/loadItem", (req, res) => {
  try {
    let merchant_id = req.body.merchant_id;
    let sql = `SELECT
    mi_item_id,
    mi_item_name,
    mi_item_image,
    mi_item_price,
    mc_category_name as mi_category,
    ms_size_name as mi_size,
    mi_is_available,
    DATE_FORMAT(mi_created_at, '%Y-%m-%d %H:%i:%s') as mi_created_at
    FROM menu_item
    INNER JOIN menu_category ON menu_item.mi_category_id = mc_category_id
    INNER JOIN menu_size ON menu_item.mi_size = ms_size_id
    WHERE mi_merchant_id = '${merchant_id}'`;

    Select(sql, (err, result) => {
      if (err) {
        console.error(err);
        res.json(JsonErrorResponse(err));
      }
      if (result != 0) {
        let data = DataModeling(result, "mi_");
        res.json(JsonDataResponse(data));
      } else {
        res.json(JsonDataResponse(result));
      }
    });
  } catch (error) {
    res.json(JsonErrorResponse(error));
  }
});

router.post("/addItem", (req, res) => {
  try {
    let status = "Active";
    let merchant_id = req.body.merchant_id;

    let createddate = GetCurrentDatetime();
    const {
      size,
      category,
      item_name,
      item_amount,
      description,
      image,
    } = req.body;

    let sanitizedAmount = item_amount.replace(/[^0-9.]/g, "");


    let sql = InsertStatement("menu_item", "mi", [
      "item_name",
      "item_image",
      "size",
      "category_id",
      "merchant_id",
      "description",
      "item_price",
      "is_available",
      "created_at",
    ]);

    let data = [
      [
        item_name,
        image,
        size,
        category,
        merchant_id,
        description,
        sanitizedAmount,
        status,
        createddate,
      ],
    ];

    let checkStatement = SelectStatement(
      "select * from menu_item where mi_item_name=? and mi_merchant_id=? and mi_size=? and mi_category_id=?",
      [item_name, merchant_id, size, category]
    );

    Check(checkStatement)
      .then((result) => {
        if (result != 0) {
          return res.json(JsonWarningResponse(MessageStatus.EXIST));
        } else {
          InsertTable(sql, data, (err, result) => {
            if (err) {
              console.log(err);
              return res.json(JsonErrorResponse(err));
            }

            res.json(JsonSuccess());
          });
        }
      })
      .catch((err) => {
        console.log(err);
        res.json(JsonErrorResponse(err));
      });
  } catch (error) {
    console.log(error);
    res.json(JsonErrorResponse(error));
  }
});

router.post("/getItem", async (req, res) => {
  try {
    let item_id = req.body.item_id;
    let sql = `SELECT
    *,
    mc_category_name as mi_category_name,
    ms_size_name as mi_size_name,
    DATE_FORMAT(mi_created_at, '%Y-%m-%d %H:%i:%s') as mi_created_at
    FROM menu_item
    INNER JOIN menu_category ON menu_item.mi_category_id = mc_category_id
    INNER JOIN menu_size ON menu_item.mi_size = ms_size_id
    WHERE mi_item_id = '${item_id}'`;

    Select(sql, (err, result) => {
      if (err) {
        console.error(err);
        res.json(JsonErrorResponse(err));
      }
      if (result != 0) {
        let data = DataModeling(result, "mi_");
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

router.put("/editItem", (req, res) => {
  try {
    const {
      merchant_id,
      item_id,
      item_name,
      size,
      category_id,
      description,
      item_price,
      is_available,
      item_image,
    } = req.body;

    let sanitizedAmount = item_price.replace(/[^0-9.]/g, "");


    console.log(req.body);


    let create_date = GetCurrentDatetime();

    let data = [];
    let columns = [];
    let arguments = [];

    if (item_name) {
      data.push(item_name);
      columns.push("item_name");
    }

    if (size) {
      data.push(size);
      columns.push("size");
    }

    if (category_id) {
      data.push(category_id);
      columns.push("category_id");
    }

    if (description) {
      data.push(description);
      columns.push("description");
    }

    if (sanitizedAmount) {
      data.push(sanitizedAmount);
      columns.push("item_price");
    }

    if (is_available) {
      data.push(is_available);
      columns.push("is_available");
    }


    if (item_image) {
      data.push(item_image);
      columns.push("item_image");
    }

    if (create_date) {
      data.push(create_date);
      columns.push("created_at");
    }


    if (item_id) {
      data.push(item_id);
      arguments.push("item_id");
    }

    let updateStatement = UpdateStatement(
      "menu_item",
      "mi",
      columns,
      arguments
    );
    let checkStatement = SelectStatement(
      "select * from menu_item where mi_item_name = ? and mi_item_image = ? and mi_size = ? and mi_category_id = ? and mi_merchant_id = ? and mi_description = ? and mi_item_price = ? and mi_is_available = ?",
      [item_name, item_image, size, category_id, merchant_id, description, item_price, is_available]
    );

    Check(checkStatement)
      .then((result) => {
        if (result != 0) {
          return res.json(JsonWarningResponse(MessageStatus.EXIST));
        } else {
          Update(updateStatement, data, (err, result) => {
            if (err) console.error("Error: ", err);
            res.json(JsonSuccess());
          });
        }
      })
      .catch((error) => {
        console.log(error);
        res.json(JsonErrorResponse(error));
      });
  } catch (error) {
    console.log(error);
    res.json(JsonErrorResponse(error));
  }
});

router.post("/loadCategory", (req, res) => {
  try {
    let merchant_id = req.body.merchant_id;
    let sql = `SELECT
    *,
      DATE_FORMAT(mc_created_at, '%Y-%m-%d %H:%i:%s') as mc_created_at
    FROM 
    menu_category
    WHERE mc_category_merchant_id = '${merchant_id}'`;

    Select(sql, (err, result) => {
      if (err) {
        console.error(err);
        res.json(JsonErrorResponse(err));
      }
      if (result != 0) {
        let data = DataModeling(result, "mc_");
        res.json(JsonDataResponse(data));
      } else {
        res.json(JsonDataResponse(result));
      }
    });
  } catch (error) {
    res.json(JsonErrorResponse(error));
  }
});

router.post("/addCategory", (req, res) => {
  try {
    let createddate = GetCurrentDatetime();
    const {
      categoryname,
      description,
      merchant_id,
    } = req.body;

    let sql = InsertStatement("menu_category", "mc", [
      "category_merchant_id",
      "category_name",
      "category_description",
      "created_at",
    ]);

    let data = [
      [
        merchant_id,
        categoryname,
        description,
        createddate,
      ],
    ];

    let checkStatement = SelectStatement(
      "select * from menu_category where mc_category_name=? and mc_category_merchant_id=?",
      [categoryname, merchant_id]
    );

    Check(checkStatement)
      .then((result) => {
        if (result != 0) {
          return res.json(JsonWarningResponse(MessageStatus.EXIST));
        } else {
          InsertTable(sql, data, (err, result) => {
            if (err) {
              console.log(err);
              return res.json(JsonErrorResponse(err));
            }

            res.json(JsonSuccess());
          });
        }
      })
      .catch((err) => {
        console.log(err);
        res.json(JsonErrorResponse(err));
      });
  } catch (error) {
    console.log(error);
    res.json(JsonErrorResponse(error));
  }
});

router.post("/getCategory", (req, res) => {
  try {
    let category_id = req.body.category_id;
    let sql = `SELECT
    *,
      DATE_FORMAT(mc_created_at, '%Y-%m-%d %H:%i:%s') as mc_created_at
    FROM 
    menu_category
    WHERE mc_category_id = '${category_id}'`;

    Select(sql, (err, result) => {
      if (err) {
        console.error(err);
        res.json(JsonErrorResponse(err));
      }
      if (result != 0) {
        let data = DataModeling(result, "mc_");
        res.json(JsonDataResponse(data));
      } else {
        res.json(JsonDataResponse(result));
      }
    });
  } catch (error) {
    res.json(JsonErrorResponse(error));
  }
});

router.put("/editCategory", (req, res) => {
  try {
    const {
      description,
      categoryname,
      category_id,
    } = req.body;

    let data = [];
    let columns = [];
    let arguments = []

    if (categoryname) {
      data.push(categoryname);
      columns.push("category_name");
    }

    if (description) {
      data.push(description);
      columns.push("category_description");
    }


    if (category_id) {
      data.push(category_id);
      arguments.push("category_id");
    }

    let updateStatement = UpdateStatement(
      "menu_category",
      "mc",
      columns,
      arguments
    );
    let checkStatement = SelectStatement(
      "select * from menu_category where mc_category_name = ? and mc_category_id = ?",
      [categoryname, category_id]
    );

    Check(checkStatement)
      .then((result) => {
        if (result != 0) {
          return res.json(JsonWarningResponse(MessageStatus.EXIST));
        } else {
          Update(updateStatement, data, (err, result) => {
            if (err) console.error("Error: ", err);
            res.json(JsonSuccess());
          });
        }
      })
      .catch((error) => {
        console.log(error);
        res.json(JsonErrorResponse(error));
      });
  } catch (error) {
    console.log(error);
    res.json(JsonErrorResponse(error));
  }
});

router.post("/loadSize", (req, res) => {
  try {
    let sql = `SELECT
    *,
      DATE_FORMAT(ms_create_date, '%Y-%m-%d %H:%i:%s') as ms_create_date
    FROM 
    menu_size`;

    Select(sql, (err, result) => {
      if (err) {
        console.error(err);
        res.json(JsonErrorResponse(err));
      }
      if (result != 0) {
        let data = DataModeling(result, "ms_");
        res.json(JsonDataResponse(data));
      } else {
        res.json(JsonDataResponse(result));
      }
    });
  } catch (error) {
    res.json(JsonErrorResponse(error));
  }
});

router.post("/addSize", (req, res) => {
  try {
    let createddate = GetCurrentDatetime();
    const {
      sizename,
    } = req.body;

    let sql = InsertStatement("menu_size", "ms", [
      "size_name",
      "create_date",
    ]);

    let data = [
      [
        sizename,
        createddate,
      ],
    ];

    let checkStatement = SelectStatement(
      "select * from menu_size where ms_size_name=?",
      [sizename]
    );

    Check(checkStatement)
      .then((result) => {
        if (result != 0) {
          return res.json(JsonWarningResponse(MessageStatus.EXIST));
        } else {
          InsertTable(sql, data, (err, result) => {
            if (err) {
              console.log(err);
              return res.json(JsonErrorResponse(err));
            }

            res.json(JsonSuccess());
          });
        }
      })
      .catch((err) => {
        // Ensure error is caught correctly here
        console.log(err);
        res.json(JsonErrorResponse(err));
      });
  } catch (error) {
    console.log(error); // Log the error properly
    res.json(JsonErrorResponse(error));
  }
});

router.post("/getSize", (req, res) => {
  try {
    let size_id = req.body.size_id;
    let sql = `SELECT
    *,
      DATE_FORMAT(ms_create_date, '%Y-%m-%d %H:%i:%s') as ms_create_date
    FROM 
    menu_size
    WHERE ms_size_id = '${size_id}'`;

    Select(sql, (err, result) => {
      if (err) {
        console.error(err);
        res.json(JsonErrorResponse(err));
      }
      if (result != 0) {
        let data = DataModeling(result, "ms_");
        res.json(JsonDataResponse(data));
      } else {
        res.json(JsonDataResponse(result));
      }
    });
  } catch (error) {
    res.json(JsonErrorResponse(error));
  }
});

router.put("/editSize", (req, res) => {
  try {
    const {
      sizename,
      size_id,
    } = req.body;

    let data = [];
    let columns = [];
    let arguments = []

    if (sizename) {
      data.push(sizename);
      columns.push("size_name");
    }


    if (size_id) {
      data.push(size_id);
      arguments.push("size_id");
    }

    let updateStatement = UpdateStatement(
      "menu_size",
      "ms",
      columns,
      arguments
    );
    let checkStatement = SelectStatement(
      "select * from menu_size where ms_size_name = ?",
      [sizename]
    );

    Check(checkStatement)
      .then((result) => {
        if (result != 0) {
          return res.json(JsonWarningResponse(MessageStatus.EXIST));
        } else {
          Update(updateStatement, data, (err, result) => {
            if (err) console.error("Error: ", err);
            res.json(JsonSuccess());
          });
        }
      })
      .catch((error) => {
        console.log(error);
        res.json(JsonErrorResponse(error));
      });
  } catch (error) {
    console.log(error);
    res.json(JsonErrorResponse(error));
  }
});

router.post("/loadCombo", (req, res) => {
  try {
    let merchant_id = req.body.merchant_id;
    let sql = `SELECT
    mc_combo_id,
    mc_meal_image,
    mc_combo_name,
    mc_price,
    mc_is_available,
    DATE_FORMAT(mc_created_at, '%Y-%m-%d %H:%i:%s') as mc_created_at
    FROM menu_combo
    WHERE mc_merchant_id = '${merchant_id}'`;

    Select(sql, (err, result) => {
      if (err) {
        console.error(err);
        res.json(JsonErrorResponse(err));
      }
      if (result != 0) {
        let data = DataModeling(result, "mc_");
        res.json(JsonDataResponse(data));
      } else {
        res.json(JsonDataResponse(result));
      }
    });
  } catch (error) {
    res.json(JsonErrorResponse(error));
  }
});

router.post("/addCombo", (req, res) => {
  try {
    let status = "Active";
    let merchant_id = req.body.merchant_id;

    let createddate = GetCurrentDatetime();
    const {
      combo_name,
      combo_description,
      combo_price,
      logo,
    } = req.body;

    let sanitizedAmount = combo_price.replace(/[^0-9.]/g, "");



    let sql = InsertStatement("menu_combo", "mc", [
      "merchant_id",
      "meal_image",
      "combo_name",
      "description",
      "price",
      "is_available",
      "created_at",
    ]);

    let data = [
      [
        merchant_id,
        logo,
        combo_name,
        combo_description,
        sanitizedAmount,
        status,
        createddate,
      ],
    ];

    let checkStatement = SelectStatement(
      "select * from menu_combo where mc_merchant_id=? and mc_combo_name=?",
      [merchant_id, combo_name]
    );

    Check(checkStatement)
      .then((result) => {
        if (result != 0) {
          return res.json(JsonWarningResponse(MessageStatus.EXIST));
        } else {
          InsertTable(sql, data, (err, result) => {
            if (err) {
              console.log(err);
              return res.json(JsonErrorResponse(err));
            }

            res.json(JsonSuccess());
          });
        }
      })
      .catch((err) => {
        console.log(err);
        res.json(JsonErrorResponse(err));
      });
  } catch (error) {
    console.log(error);
    res.json(JsonErrorResponse(error));
  }
});

router.post("/getCombo", async (req, res) => {
  try {
    let combo_id = req.body.combo_id;
    let sql = `SELECT 
      *,
      DATE_FORMAT(mc_created_at, '%Y-%m-%d %H:%i:%s') as mc_created_at
      FROM menu_combo
      WHERE mc_combo_id = '${combo_id}'`;

    Select(sql, (err, result) => {
      if (err) {
        console.error(err);
        res.json(JsonErrorResponse(err));
      }
      if (result != 0) {
        let data = DataModeling(result, "mc_");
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

router.put("/editCombo", (req, res) => {
  try {
    const {
      combo_id,
      combo_name,
      combo_price,
      logo,
      combo_description,
      combo_availability,
    } = req.body;

    let sanitizedAmount = combo_price.replace(/[^0-9.]/g, "");
    let create_date = GetCurrentDatetime();

    let data = [];
    let columns = [];
    let arguments = [];

    if (combo_name) {
      data.push(combo_name);
      columns.push("combo_name");
    }

    if (sanitizedAmount) {
      data.push(sanitizedAmount);
      columns.push("price");
    }

    if (logo) {
      data.push(logo);
      columns.push("meal_image");
    }

    if (combo_description) {
      data.push(combo_description);
      columns.push("description");
    }

    if (combo_availability) {
      data.push(combo_availability);
      columns.push("is_available");
    }

    if (create_date) {
      data.push(create_date);
      columns.push("created_at");
    }

    if (combo_id) {
      data.push(combo_id);
      arguments.push("combo_id");
    }

    let updateStatement = UpdateStatement(
      "menu_combo",
      "mc",
      columns,
      arguments
    );
    let checkStatement = SelectStatement(
      "select * from menu_combo where mc_combo_name = ? and mc_meal_image = ? and mc_description = ? and mc_is_available = ? and mc_price = ?",
      [combo_name, logo, combo_description, combo_availability, combo_price]
    );

    Check(checkStatement)
      .then((result) => {
        if (result != 0) {
          return res.json(JsonWarningResponse(MessageStatus.EXIST));
        } else {
          Update(updateStatement, data, (err, result) => {
            if (err) console.error("Error: ", err);
            res.json(JsonSuccess());
          });
        }
      })
      .catch((error) => {
        console.log(error);
        res.json(JsonErrorResponse(error));
      });
  } catch (error) {
    console.log(error);
    res.json(JsonErrorResponse(error));
  }
});

router.post("/loadSolo", (req, res) => {
  try {
    let merchant_id = req.body.merchant_id;
    let sql = `SELECT
    ms_solo_id,
    ms_meal_image,
    ms_solo_name,
    ms_price,
    ms_is_available,
    DATE_FORMAT(ms_created_at, '%Y-%m-%d %H:%i:%s') as ms_created_at
    FROM menu_solo
    WHERE ms_merchant_id = '${merchant_id}'`;

    Select(sql, (err, result) => {
      if (err) {
        console.error(err);
        res.json(JsonErrorResponse(err));
      }
      if (result != 0) {
        let data = DataModeling(result, "ms_");
        res.json(JsonDataResponse(data));
      } else {
        res.json(JsonDataResponse(result));
      }
    });
  } catch (error) {
    res.json(JsonErrorResponse(error));
  }
});

router.post("/addSolo", (req, res) => {
  try {
    let status = "Active";
    let merchant_id = req.body.merchant_id;

    let createddate = GetCurrentDatetime();
    const {
      solo_name,
      solo_description,
      solo_price,
      logo,
    } = req.body;

    let sanitizedAmount = solo_price.replace(/[^0-9.]/g, "");


    let sql = InsertStatement("menu_solo", "ms", [
      "merchant_id",
      "meal_image",
      "solo_name",
      "description",
      "price",
      "is_available",
      "created_at",
    ]);

    let data = [
      [
        merchant_id,
        logo,
        solo_name,
        solo_description,
        sanitizedAmount,
        status,
        createddate,
      ],
    ];

    let checkStatement = SelectStatement(
      "select * from menu_solo where ms_merchant_id=? and ms_solo_name=?",
      [merchant_id, solo_name]
    );

    Check(checkStatement)
      .then((result) => {
        if (result != 0) {
          return res.json(JsonWarningResponse(MessageStatus.EXIST));
        } else {
          InsertTable(sql, data, (err, result) => {
            if (err) {
              console.log(err);
              return res.json(JsonErrorResponse(err));
            }

            res.json(JsonSuccess());
          });
        }
      })
      .catch((err) => {
        console.log(err);
        res.json(JsonErrorResponse(err));
      });
  } catch (error) {
    console.log(error);
    res.json(JsonErrorResponse(error));
  }
});

router.post("/getSolo", async (req, res) => {
  try {
    let solo_id = req.body.solo_id;
    let sql = `SELECT 
      *,
      DATE_FORMAT(ms_created_at, '%Y-%m-%d %H:%i:%s') as ms_created_at
      FROM menu_solo
      WHERE ms_solo_id = '${solo_id}'`;

    Select(sql, (err, result) => {
      if (err) {
        console.error(err);
        res.json(JsonErrorResponse(err));
      }
      if (result != 0) {
        let data = DataModeling(result, "ms_");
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

router.put("/editSolo", (req, res) => {
  try {
    const {
      solo_id,
      solo_name,
      solo_price,
      logo,
      solo_description,
      solo_availability,
    } = req.body;

    let sanitizedAmount = solo_price.replace(/[^0-9.]/g, "");
    let create_date = GetCurrentDatetime();

    let data = [];
    let columns = [];
    let arguments = [];

    if (solo_name) {
      data.push(solo_name);
      columns.push("solo_name");
    }

    if (sanitizedAmount) {
      data.push(sanitizedAmount);
      columns.push("price");
    }

    if (logo) {
      data.push(logo);
      columns.push("meal_image");
    }

    if (solo_description) {
      data.push(solo_description);
      columns.push("description");
    }

    if (solo_availability) {
      data.push(solo_availability);
      columns.push("is_available");
    }

    if (create_date) {
      data.push(create_date);
      columns.push("created_at");
    }

    if (solo_id) {
      data.push(solo_id);
      arguments.push("solo_id");
    }

    let updateStatement = UpdateStatement(
      "menu_solo",
      "ms",
      columns,
      arguments
    );
    let checkStatement = SelectStatement(
      "select * from menu_solo where ms_solo_name = ? and ms_meal_image = ? and ms_description = ? and ms_is_available = ? and ms_price = ?",
      [solo_name, logo, solo_description, solo_availability, solo_price]
    );

    Check(checkStatement)
      .then((result) => {
        if (result != 0) {
          return res.json(JsonWarningResponse(MessageStatus.EXIST));
        } else {
          Update(updateStatement, data, (err, result) => {
            if (err) console.error("Error: ", err);
            res.json(JsonSuccess());
          });
        }
      })
      .catch((error) => {
        console.log(error);
        res.json(JsonErrorResponse(error));
      });
  } catch (error) {
    console.log(error);
    res.json(JsonErrorResponse(error));
  }
});

router.post("/loadExtra", (req, res) => {
  try {
    let merchant_id = req.body.merchant_id;
    let sql = `SELECT
    me_extra_id,
    me_extra_image,
    me_extra_name,
    me_extra_price,
    me_is_available,
    DATE_FORMAT(me_created_at, '%Y-%m-%d %H:%i:%s') as me_created_at
    FROM menu_extras
    WHERE me_merchant_id = '${merchant_id}'`;

    Select(sql, (err, result) => {
      if (err) {
        console.error(err);
        res.json(JsonErrorResponse(err));
      }
      if (result != 0) {
        let data = DataModeling(result, "me_");
        res.json(JsonDataResponse(data));
      } else {
        res.json(JsonDataResponse(result));
      }
    });
  } catch (error) {
    res.json(JsonErrorResponse(error));
  }
});

router.post("/addExtra", (req, res) => {
  try {
    let status = "Active";
    let merchant_id = req.body.merchant_id;

    let createddate = GetCurrentDatetime();
    const {
      extra_name,
      extra_description,
      extra_price,
      logo,
    } = req.body;

    let sanitizedAmount = extra_price.replace(/[^0-9.]/g, "");


    let sql = InsertStatement("menu_extras", "me", [
      "merchant_id",
      "extra_image",
      "extra_name",
      "description",
      "extra_price",
      "is_available",
      "created_at",
    ]);

    let data = [
      [
        merchant_id,
        logo,
        extra_name,
        extra_description,
        sanitizedAmount,
        status,
        createddate,
      ],
    ];

    let checkStatement = SelectStatement(
      "select * from menu_extras where me_merchant_id=? and me_extra_name=?",
      [merchant_id, extra_name]
    );

    Check(checkStatement)
      .then((result) => {
        if (result != 0) {
          return res.json(JsonWarningResponse(MessageStatus.EXIST));
        } else {
          InsertTable(sql, data, (err, result) => {
            if (err) {
              console.log(err);
              return res.json(JsonErrorResponse(err));
            }

            res.json(JsonSuccess());
          });
        }
      })
      .catch((err) => {
        console.log(err);
        res.json(JsonErrorResponse(err));
      });
  } catch (error) {
    console.log(error);
    res.json(JsonErrorResponse(error));
  }
});

router.post("/getExtra", async (req, res) => {
  try {
    let extra_id = req.body.extra_id;
    let sql = `SELECT 
      *
      FROM menu_extras
      WHERE me_extra_id = '${extra_id}'`;

    Select(sql, (err, result) => {
      if (err) {
        console.error(err);
        res.json(JsonErrorResponse(err));
      }
      if (result != 0) {
        let data = DataModeling(result, "me_");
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

router.put("/editExtra", (req, res) => {
  try {
    const {
      extra_id,
      extra_name,
      extra_price,
      logo,
      extra_description,
      extra_availability,
    } = req.body;

    console.log(logo, 'img');


    let sanitizedAmount = extra_price.replace(/[^0-9.]/g, "");
    let create_date = GetCurrentDatetime();

    let data = [];
    let columns = [];
    let arguments = [];

    if (extra_name) {
      data.push(extra_name);
      columns.push("extra_name");
    }

    if (sanitizedAmount) {
      data.push(sanitizedAmount);
      columns.push("extra_price");
    }

    if (logo) {
      data.push(logo);
      columns.push("extra_image");
    }

    if (extra_description) {
      data.push(extra_description);
      columns.push("description");
    }

    if (extra_availability) {
      data.push(extra_availability);
      columns.push("is_available");
    }

    if (create_date) {
      data.push(create_date);
      columns.push("created_at");
    }

    if (extra_id) {
      data.push(extra_id);
      arguments.push("extra_id");
    }

    let updateStatement = UpdateStatement(
      "menu_extras",
      "me",
      columns,
      arguments
    );

    let checkStatement = SelectStatement(
      "select * from menu_extras where me_extra_name = ? and me_extra_image = ? and me_description = ? and me_is_available = ? and me_extra_price = ?",
      [extra_name, logo, extra_description, extra_availability, extra_price]
    );

    Check(checkStatement)
      .then((result) => {
        if (result != 0) {
          return res.json(JsonWarningResponse(MessageStatus.EXIST));
        } else {
          Update(updateStatement, data, (err, result) => {
            if (err) console.error("Error: ", err);
            res.json(JsonSuccess());
          });
        }
      })
      .catch((error) => {
        console.log(error);
        res.json(JsonErrorResponse(error));
      });
  } catch (error) {
    console.log(error);
    res.json(JsonErrorResponse(error));
  }
});

//#endregion

//#region With Token Api

// router.post("/assignRider", verifyJWT, (req, res) => {
//   try {
//     const { order_id, rider_id, delivery_fee, distance } = req.body;

//     if (!order_id || !rider_id || !delivery_fee || !distance) {
//       return res.status(400).json(JsonErrorResponse("All fields are required"));
//     }

//     const sanitizedDeliveryFee = parseFloat(
//       delivery_fee.replace(/[^\d.-]/g, "")
//     );

//     if (isNaN(sanitizedDeliveryFee)) {
//       return res.status(400).json(JsonErrorResponse("Invalid delivery fee"));
//     }

//     let order_take = GetCurrentDatetime();
//     let status = "Pending";

//     let sql = InsertStatement("order_riders_table", "ort", [
//       "order_id",
//       "rider_id",
//       "status",
//       "take_order_time",
//       "distance",
//       "del_fee",
//     ]);

//     let data = [[order_id, rider_id, status, order_take, distance, sanitizedDeliveryFee]];

//     let checkStatement = SelectStatement(
//       "select * from order_riders_table where ort_order_id=? and ort_rider_id=?",
//       [order_id, rider_id]
//     );

//     Check(checkStatement)
//       .then((result) => {
//         if (result != 0) {
//           return res.json(JsonWarningResponse(MessageStatus.EXIST));
//         } else {
//           InsertTable(sql, data, (err, result) => {
//             if (err) {
//               console.log(err);
//               return res.json(JsonErrorResponse(err));
//             }
//             res.json(JsonSuccess());
//           });
//         }
//       })
//       .catch((err) => {
//         console.log(err);
//         res.json(JsonErrorResponse(err));
//       });
//   } catch (error) {
//     console.log(error);
//     res.json(JsonErrorResponse(error));
//   }
// });

// router.put("/approvePayment", verifyJWT, (req, res) => {
//   try {
//     const {
//       order_id,
//     } = req.body;
//     let status = "Paid";
//     let paid_date = GetCurrentDatetime();

//     let data = [];
//     let columns = [];
//     let arguments = [];

//     if (paid_date) {
//       data.push(paid_date);
//       columns.push("approved_paid_date");
//     }

//     if (status) {
//       data.push(status);
//       columns.push("order_status");
//     }

//     if (order_id) {
//       data.push(order_id);
//       arguments.push("order_id");
//     }

//     let updateStatement = UpdateStatement(
//       "master_order",
//       "mo",
//       columns,
//       arguments
//     );

//     Update(updateStatement, data, (err, result) => {
//       if (err) console.error("Error: ", err);
//       res.json(JsonSuccess());
//     });
//   } catch (error) {
//     console.log(error);
//     res.json(JsonErrorResponse(error));
//   }
// });

// router.post("/loadOrder", verifyJWT, (req, res) => {
//   try {
//     let merchant_id = req.body.merchant_id;
//     let status = req.body.status;
//     const allowedStatuses = ["Pending", "To Be Paid", "To Approved", "Paid", "Order Complete"];

//     let statusArray = Array.isArray(status) ? status : status.split(",").map(s => s.trim());
//     let validStatuses = statusArray.filter(s => allowedStatuses.includes(s));

//     if (validStatuses.length === 0) {
//       return res.status(400).json(JsonErrorResponse("Invalid status provided"));
//     }

//     let formattedStatus = validStatuses.map(s => `'${s}'`).join(", ");

//     let sql = `
//       SELECT 
//         mo.*, 
//         CONCAT(mc.mc_first_name, ' ', mc.mc_last_name) AS mo_fullname,
//         CASE 
//           WHEN ort.ort_status = 'Rider Accepted' THEN 1 
//           ELSE 0 
//         END AS has_rider
//       FROM master_order mo
//       INNER JOIN master_customer mc ON mo.mo_customer_id = mc.mc_customer_id
//       LEFT JOIN order_riders_table ort ON mo.mo_order_id = ort.ort_order_id 
//           AND ort.ort_status = 'Rider Accepted'
//       WHERE mo.mo_merchant_id = '${merchant_id}'
//       AND mo.mo_order_status IN (${formattedStatus})
//     `;

//     Select(sql, (err, result) => {
//       if (err) {
//         console.error(err);
//         return res.json(JsonErrorResponse(err));
//       }
//       if (result.length > 0) {
//         let data = DataModeling(result, "mc_");
//         return res.json(JsonDataResponse(data));
//       } else {
//         return res.json(JsonDataResponse([]));
//       }
//     });
//   } catch (error) {
//     return res.json(JsonErrorResponse(error));
//   }
// });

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


function calculateDeliveryFee(distance) {
  const baseFee = 65.0;
  const additionalFeePerKm = 10.0;
  if (distance <= 1) {
    return baseFee;
  } else {
    return baseFee + Math.ceil(distance - 1) * additionalFeePerKm;
  }
}

async function getGoogleDistanceAndFee(origin, destination) {
  try {
    const googleApiKey = GOOGLE_API_KEY;
    const GOOGLE_MAPS_URL = "https://routes.googleapis.com/directions/v2:computeRoutes";

    const [originLat, originLng] = origin.split(",");
    const [destinationLat, destinationLng] = destination.split(",");

    const requestBody = {
      origin: {
        location: {
          latLng: { latitude: parseFloat(originLat), longitude: parseFloat(originLng) },
        },
      },
      destination: {
        location: {
          latLng: { latitude: parseFloat(destinationLat), longitude: parseFloat(destinationLng) },
        },
      },
      travelMode: "DRIVE",
      routingPreference: "TRAFFIC_AWARE",
    };

    const response = await axios.post(GOOGLE_MAPS_URL, requestBody, {
      headers: {
        "Content-Type": "application/json",
        "X-Goog-Api-Key": googleApiKey,
        "X-Goog-FieldMask": "routes.distanceMeters,routes.duration",
      },
    });

    if (!response.data.routes || response.data.routes.length === 0) {
      console.error("Google Routes API error:", response.data);
      return { error: "No route found" };
    }

    const distanceMeters = response.data.routes[0].distanceMeters;
    let durationSeconds = response.data.routes[0].duration;

    if (typeof durationSeconds === "string" && durationSeconds.endsWith("s")) {
      durationSeconds = parseInt(durationSeconds.replace("s", ""), 10);
    }

    if (isNaN(durationSeconds) || durationSeconds <= 0) {
      console.error("Invalid estimated time:", durationSeconds);
      return { error: "Invalid estimated time from Google API" };
    }

    const distanceKm = (distanceMeters / 1000).toFixed(2);
    const estimatedTime = Math.ceil(durationSeconds / 60);

    const deliveryFee = calculateDeliveryFee(parseFloat(distanceKm));

    return { distanceKm, estimatedTime, deliveryFee };
  } catch (err) {
    console.error("Error fetching Google Maps data:", err);
    return { error: "Failed to fetch data from Google API" };
  }
}
//#endregion
