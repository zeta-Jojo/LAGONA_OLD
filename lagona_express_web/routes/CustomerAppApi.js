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
const {
  CustomerLogin,
  generateCode,
} = require("./repository/helper");
const { EncrypterString, Encrypter } = require("./repository/crytography");
var router = express.Router();
const verifyJWT = require("../middleware/authenticator");
const sendMail = require("./utility/mailer");
const { or } = require("sequelize");
const { sendNotification } = require("./controller/onesignal");
require("dotenv").config();
const admin = require("./controller/firebase_admin");




module.exports = router;

let GOOGLE_API_KEY = process.env._GOOGLE_MAP_API_KEY


//#region WitOut Token Api

router.post("/signUp", (req, res) => {
  try {
    const {
      first_name,
      middle_name,
      last_name,
      validid,
      email,
      username,
      password,
      mobile,
    } = req.body;
    let status = "Inactive";
    let create_date = GetCurrentDatetime();
    const otp = generateCode(5);
    const customer_otp_valid = GetCurrentDatetimeAdd1Hour(otp);


    let encrypted = EncrypterString(password);

    let sql = InsertStatement("master_customer", "mc", [
      "first_name",
      "middle_name",
      "last_name",
      "valid_id",
      "email",
      "username",
      "password",
      "mobile",
      "otp",
      "otp_valid",
      "create_date",
      "status",
    ]);

    let data = [
      [
        first_name,
        middle_name,
        last_name,
        validid,
        email,
        username,
        encrypted,
        mobile,
        otp,
        customer_otp_valid,
        create_date,
        status,
      ],
    ];

    let validationQuery1 = SelectStatement(
      `SELECT 1 FROM master_customer WHERE mc_mobile = ?`,
      [mobile]
    );

    let validationQuery2 = SelectStatement(
      `SELECT 1 FROM master_customer WHERE mc_email = ?`,
      [email]
    );

    Check(validationQuery1)
      .then((result1) => {
        if (result1.length > 0) {
          return Promise.reject(
            JsonWarningResponse(MessageStatus.EXIST, MessageStatus.EXISTMOBILE)
          );
        }
        return Check(validationQuery2);
      })
      .then((result2) => {
        if (result2.length > 0) {
          return Promise.reject(
            JsonWarningResponse(MessageStatus.EXIST, MessageStatus.EXISTEMAIL)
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
              "Thank you for using our app! To verify your email, please enter the OTP code below:",
              `Your OTP code is: ${otp} — this will expire in 1 hour`
            );
            console.log("OTP sent to email: " + email);
          } catch (error) {
            console.error("Error sending OTP email:", error);
          }
          res.json(JsonSuccess());
          // res.json(JsonDataResponse("Email sent successfully to: " + email));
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

router.post("/verifyOtpCustomer", async (req, res) => {
  try {
    const { email, otp } = req.body;
    const status = "Active";

    const sql = `
      SELECT 
        DATE_FORMAT(mc_otp_valid, '%Y-%m-%d %H:%i:%s') AS mc_otp_valid
      FROM master_customer
      WHERE mc_email = '${email}'
      AND mc_otp = '${otp}'
    `;

    Select(sql, (err, result) => {
      if (err) {
        console.error("Database error:", err);
        return res.json(JsonErrorResponse(err));
      }

      if (result.length === 0) {
        return res.json(JsonWarningResponse("Invalid OTP or email"));
      }

      const otpValidTime = new Date(result[0].mc_otp_valid);
      const currentTime = new Date();

      if (currentTime > otpValidTime) {
        return res.json(
          JsonWarningResponse("OTP has expired. Please request a new one.")
        );
      }

      const updateStatement = UpdateStatement(
        "master_customer",
        "mc",
        ["status"],
        ["email"]
      );

      const data = [status, email];

      Update(updateStatement, data, (err, updateResult) => {
        if (err) {
          console.error("Error updating rider status: ", err);
          return res.json(JsonErrorResponse(err));
        }
          res.json(JsonSuccess());
        // return res.json(
        //   JsonDataResponse(
        //     "Your account has completed the registration. Enjoy our service!"
        //   )
        // );
      });
    });
  } catch (error) {
    console.error("Unexpected error:", error);
    res.json(JsonErrorResponse(error));
  }
});

router.get("/loadMerchant", (req, res) => {
  try {
    let sql = `
        SELECT
        mm_merchant_id,
        mm_merchant_code,
        mm_business_name,
        mm_business_branch
        FROM master_merchant
        WHERE mm_status = 'Active'`;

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

router.post("/loadMerchantLimit", (req, res) => {
  try {
    let type = req.body.type;
    let sql = `
        SELECT
        mm_merchant_id,
        mm_merchant_code,
        mm_business_name,
        mm_business_branch
        FROM master_merchant
        WHERE mm_status = 'Active'
        AND mm_merchant_type = '${type}'
        LIMIT 10`;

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

router.post("/loadMerchantDetail", (req, res) => {
  try {
    let merchant_id = req.body.merchant_id;
    let sql = `
        SELECT
        mm_merchant_id,
        mm_merchant_code,
        mm_business_name,
        mm_business_branch,
        mm_logo
        FROM master_merchant
        WHERE mm_status = 'Active'
        AND mm_merchant_id = '${merchant_id}'`;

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

router.post("/loadLogoMerchant", (req, res) => {
  try {
    let merchant_id = req.body.merchant_id;
    let sql = `
        SELECT
        mm_merchant_id,
        mm_logo
        FROM master_merchant
        WHERE mm_status = 'Active'
        AND mm_merchant_id = '${merchant_id}'`;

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

router.post("/getCategoryMerch", (req, res) => {
  try {
    let merchant_id = req.body.merchant_id;
    let sql = `
        SELECT 
        *
        FROM menu_category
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
    console.log(error);
    res.json(JsonErrorResponse(error));
  }
});

router.post("/getTypeMerch", (req, res) => {
  try {
    let type = req.body.type;
    let sql = `
        SELECT 
        mm_merchant_id,
        mm_merchant_code,
        mm_business_name,
        mm_business_branch
        FROM master_merchant
        WHERE mm_merchant_type = '${type}'`;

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

router.post("/loginCustomer", (req, res) => {
  try {
    const { username, password, fcm_token } = req.body;
    let role_type = "Customer";

    Encrypter(password, (err, encrypted) => {
      if (err) return console.error("Error: ", err);

      let sql = `SELECT
          mc_customer_id as cus_id,
          CONCAT(mc_first_name,' ',mc_last_name) as cus_fullname,
          mc_status as status
          FROM master_customer
          WHERE mc_username = '${username}'
          AND mc_password = '${encrypted}'`;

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

          let data = CustomerLogin(result);

          data.forEach((user) => {
            const tokenPayload = {
              cus_id: user.cus_id,
              cus_fullname: user.cus_fullname,
            };

            // const token = jwt.sign(tokenPayload, process.env._SECRET_KEY, {
            //   expiresIn: null,
            // });

            const token = jwt.sign(tokenPayload, process.env._SECRET_KEY);
            const encryptedToken = EncrypterString(token, {});

            req.session.jwt = encryptedToken;
            req.session.cus_id = user.cus_id;
            req.session.cus_fullname = user.cus_fullname;
            req.session.role_type = user.role_type;
            user.token = encryptedToken;
          });

          let customerId = result[0].cus_id;

          let tokenData = [];
          let columns = [];
          let arguments = [];

          if (fcm_token) {
            tokenData.push(fcm_token);
            columns.push("fcm_token");
          }

          if (customerId) {
            tokenData.push(customerId);
            arguments.push("customer_id");
          }

          let updateStatement = UpdateStatement(
            "master_customer",
            "mc",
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

router.post("/logoutCustomer", (req, res) => {
  req.session.destroy((err) => {
    if (err)
      res.json({
        msg: err,
      });
    res.json({
      msg: "success",
    });
  });
});

router.get("/search/:keyword", (req, res) => {
  try {
    let keyword = req.params.keyword?.trim();

    keyword = keyword ? keyword.replace(/'/g, "''") : null;

    let sql = `
      SELECT
        mm_merchant_id,
        mm_business_name,
        mm_business_branch
      FROM master_merchant
      WHERE mm_status = 'Active'
    `;

    if (keyword) {
      sql += ` AND (
        mm_business_name LIKE '%${keyword}%' OR
        mm_business_branch LIKE '%${keyword}%' OR
        mm_merchant_code LIKE '%${keyword}%' OR
        mm_merchant_type LIKE '%${keyword}%' OR
        mm_merchant_address LIKE '%${keyword}%'
      )`;
    }

    sql += ` ORDER BY mm_business_name ASC`;

    Select(sql, (err, result) => {
      if (err) {
        console.error(err);
        return res.json(JsonErrorResponse(err));
      }

      const data = result !== 0 ? DataModeling(result, "mm_") : [];
      res.json(JsonDataResponse(data));
    });
  } catch (error) {
    console.error(error);
    res.json(JsonErrorResponse(error));
  }
});


router.get("/getSize", (req, res) => {
  try {
    let sql = `
    SELECT
    *
    FROM menu_size`;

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

router.post("/getItem", (req, res) => {
  try {
    let merchant_id = req.body.merchant_id;
    let sql = `
    SELECT
    mi_item_id,
    mi_item_name,
    ms_size_name as mi_name,
    mc_category_name as mi_category,
    mi_item_price,
    mi_description
    FROM menu_item
    INNER JOIN menu_size ON menu_item.mi_size = ms_size_id
    INNER JOIN menu_category ON menu_item.mi_category_id = mc_category_id
    WHERE mi_is_available = 'Active'
    AND mi_merchant_id = '${merchant_id}'`;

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

router.post("/getItemImage", (req, res) => {
  try {
    let item_id = req.body.item_id;
    let sql = `
    SELECT
    mi_item_id,
    mi_item_image
    FROM menu_item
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

router.post("/getMenuSolo", (req, res) => {
  try {
    let merchant_id = req.body.merchant_id;
    let sql = `
    SELECT
    ms_solo_id,
    ms_solo_name,
    ms_description,
    ms_price
    FROM menu_solo
    WHERE ms_is_available = 'Active'
    AND ms_merchant_id = '${merchant_id}'`;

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

router.post("/getMenuSoloImage", (req, res) => {
  try {
    let item_id = req.body.item_id;
    let sql = `
    SELECT
    ms_solo_id,
    ms_meal_image
    FROM menu_solo
    WHERE ms_solo_id = '${item_id}'`;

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

router.post("/getCombo", (req, res) => {
  try {
    let merchant_id = req.body.merchant_id;
    let sql = `
    SELECT
    mc_combo_id,
    mc_combo_name,
    mc_description,
    mc_price
    FROM menu_combo
    WHERE mc_is_available = 'Active'
    AND mc_merchant_id = '${merchant_id}'`;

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

router.post("/geComboImage", (req, res) => {
  try {
    let combo_id = req.body.combo_id;
    let sql = `
    SELECT
    mc_combo_id,
    mc_meal_image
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

router.post("/getExtra", (req, res) => {
  try {
    let merchant_id = req.body.merchant_id;
    let sql = `
    SELECT
    me_extra_id,
    me_extra_name,
    me_description,
    me_extra_price
    FROM menu_extras
    WHERE me_is_available = 'Active'
    AND me_merchant_id = '${merchant_id}'`;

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

router.post("/geExtraImage", (req, res) => {
  try {
    let combo_id = req.body.combo_id;
    let sql = `
    SELECT
    me_extra_id,
    me_extra_image
    FROM menu_extras
    WHERE me_extra_id = '${combo_id}'`;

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

router.post("/getCompleteItem", (req, res) => {
  try {
    let item_id = req.body.item_id;
    let sql = `
        SELECT
        *,
        'Item' as mi_item_category
        FROM menu_item
        WHERE mi_is_available = 'Active'
        AND mi_item_id = '${item_id}'`;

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

router.post("/getCompleteSolo", (req, res) => {
  try {
    let solo_id = req.body.solo_id;
    let sql = `
        SELECT
        ms_solo_id,
        ms_merchant_id as ms_solo_merchant_id,
        ms_meal_image as ms_solo_image,
        ms_solo_name,
        ms_description as ms_solo_description,
        ms_price as ms_solo_price,
        ms_is_available as ms_solo_is_available,
        ms_created_at as ms_solo_created_at,
        'Solo' as ms_solo_category
        FROM menu_solo
        WHERE ms_is_available = 'Active'
        AND ms_solo_id = '${solo_id}'`;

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

router.post("/getCompleteCombo", (req, res) => {
  try {
    let combo_id = req.body.combo_id;
    let sql = `
        SELECT
        mc_combo_id,
        mc_merchant_id as mc_combo_merchant_id,
        mc_meal_image as mc_combo_image,
        mc_combo_name,
        mc_description as mc_combo_description,
        mc_price as mc_combo_price,
        mc_is_available as mc_combo_is_available,
        mc_created_at as mc_combo_created_at,
        'Combo' as mc_combo_category
        FROM menu_combo
        WHERE mc_is_available = 'Active'
        AND mc_combo_id = '${combo_id}'`;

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

router.post("/getCompleteExtra", (req, res) => {
  try {
    let extra_id = req.body.extra_id;
    let sql = `
        SELECT
        me_extra_id,
        me_merchant_id as me_extra_merchant_id,
        me_extra_image,
        me_extra_name,
        me_description as me_extra_description,
        me_extra_price,
        me_is_available as me_extra_is_available,
        me_created_at as me_extra_created_at,
        'Extras' as me_extra_category
        FROM menu_extras
        WHERE me_is_available = 'Active'
        AND me_extra_id = '${extra_id}'`;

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

router.post("/completeOrder", (req, res) => {
  try {
    const { order_id } = req.body;

    let status = "Order Complete";
    let paid_date = GetCurrentDatetime();

    let data = [];
    let columns = [];
    let arguments = [];

    if (paid_date) {
      data.push(paid_date);
      columns.push("customer_complete");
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
        console.error("Error updating order:", err);
        return res.status(500).json(JsonErrorResponse(err));
      }
      res.json(JsonSuccess());
    });
  } catch (error) {
    res.json(JsonErrorResponse(error));
    console.log(error);
  }
});

//#endregion

//#region With Token Api

// router.post("/customerCheckout", verifyJWT, async (req, res) => {
//   try {
//     const { orderData } = req.body;

//     console.log('data', orderData);

//     if (!Array.isArray(orderData) || orderData.length === 0) {
//       return res.status(400).json(JsonErrorResponse("Invalid order data"));
//     }

//     for (const OrderData of orderData) {
//       const {
//         merchant_id,
//         customer_id,
//         order_type,
//         estimated_time,
//         lagona_fee,
//         order_total,
//         address_id,
//         order_note,
//         order_fee,
//         delivery_fee,
//         order_details,
//       } = OrderData;

//       if (
//         !merchant_id ||
//         !customer_id ||
//         !order_type ||
//         !estimated_time ||
//         lagona_fee === undefined ||
//         order_total === undefined ||
//         !address_id ||
//         !Array.isArray(order_details) ||
//         order_details.length === 0
//       ) {
//         return res.status(400).json(JsonErrorResponse("All fields are required and order_details must be a non-empty array"));
//       }

//       const checkMerchantQuery = SelectStatement(
//         "SELECT * FROM master_merchant WHERE mm_merchant_id = ?",
//         [merchant_id]
//       );
//       const merchantExists = await Check(checkMerchantQuery);
//       if (!merchantExists || merchantExists.length === 0) {
//         return res.status(400).json(JsonErrorResponse("Merchant does not exist"));
//       }

//       const checkCustomerQuery = SelectStatement(
//         "SELECT * FROM master_customer WHERE mc_customer_id = ?",
//         [customer_id]
//       );
//       const customerExists = await Check(checkCustomerQuery);
//       if (!customerExists || customerExists.length === 0) {
//         return res.status(400).json(JsonErrorResponse("Customer does not exist"));
//       }

//       const checkAddressQuery = SelectStatement(
//         "SELECT * FROM customer_address WHERE ca_address_id = ? AND ca_customer_id = ?",
//         [address_id, customer_id]
//       );
//       const addressExists = await Check(checkAddressQuery);
//       if (!addressExists || addressExists.length === 0) {
//         return res.status(400).json(JsonErrorResponse("Address does not exist"));
//       }

//       for (const item of order_details) {
//         if (!item.category || !item.product_id) {
//           return res.status(400).json(JsonErrorResponse("Invalid order details format"));
//         }

//         let checkProductQuery;
//         switch (item.category) {
//           case "Item":
//             checkProductQuery = SelectStatement(
//               "SELECT * FROM menu_item WHERE mi_item_id = ?",
//               [item.product_id]
//             );
//             break;
//           case "Solo":
//             checkProductQuery = SelectStatement(
//               "SELECT * FROM menu_solo WHERE ms_solo_id = ?",
//               [item.product_id]
//             );
//             break;
//           case "Combo":
//             checkProductQuery = SelectStatement(
//               "SELECT * FROM menu_combo WHERE mc_combo_id = ?",
//               [item.product_id]
//             );
//             break;
//           case "Extra":
//             checkProductQuery = SelectStatement(
//               "SELECT * FROM menu_extras WHERE me_extra_id = ?",
//               [item.product_id]
//             );
//             break;
//           default:
//             return res.status(400).json(JsonErrorResponse("Wrong category"));
//         }

//         const productExists = await Check(checkProductQuery);
//         if (!productExists || productExists.length === 0) {
//           return res.status(400).json(JsonErrorResponse(`Invalid product_id for category ${item.category}`));
//         }
//       }

//       const orderCode = generateCode(5);
//       const orderStatus = "Pending";
//       const createDate = GetCurrentDatetime();

//       const masterOrderData = {
//         order_code: orderCode,
//         merchant_id: merchant_id,
//         customer_id: customer_id,
//         order_type: order_type,
//         order_type_charge: 0.0,
//         order_details: JSON.stringify(order_details),
//         order_note: order_note || "",
//         delivery_fee: delivery_fee || 0.0,
//         order_fee: order_fee || 0.0,
//         lagona_fee: lagona_fee,
//         order_total: order_total,
//         order_status: orderStatus,
//         payment_screenshots: "",
//         address_id: address_id,
//         estimated_time: estimated_time,
//       };

//       const masterOrderSql = InsertStatement(
//         "master_order",
//         "mo",
//         Object.keys(masterOrderData)
//       );
//       const masterOrderValues = [Object.values(masterOrderData)];

//       InsertTable(masterOrderSql, masterOrderValues, (err, result) => {
//         if (err) {
//           console.error("Error inserting into master_order:", err);
//           return res.status(500).json(JsonErrorResponse("Failed to create order"));
//         }

//         const orderId = result[0].id;

//         const orderDetailsData = order_details.map((item) => [
//           orderId,
//           item.category,
//           item.product_id,
//           item.quantity,
//           "Pending",
//           createDate,
//         ]);

//         const orderDetailsSql = InsertStatement("order_details", "od", [
//           "order_id",
//           "order_category",
//           "product_id",
//           "quantity",
//           "status",
//           "create_date",
//         ]);

//         InsertTable(orderDetailsSql, orderDetailsData, (err) => {
//           if (err) {
//             console.error("Error inserting into order_details:", err);
//             return res.status(500).json(JsonErrorResponse("Failed to add order details"));
//           }

//           let message = {
//             contents: { en: `New order #${orderId} received!` },
//             include_external_user_ids: [`merchant_${merchant_id}`],
//             data: { order_id: orderId, status: "Pending" },
//           };

//           console.log("Sending notification to merchant:", `merchant_${merchant_id}`);

//           sendNotification(message, (err, response) => {
//             if (err) {
//               console.error("Error sending notification:", err);
//             } else {
//               console.log("Notification sent to merchant:", response);
//             }
//           });


//           res.json({
//             success: true,
//             message: "Order placed successfully",
//             order_id: orderId,
//           });
//         });
//       });
//     }
//   } catch (error) {
//     console.error("Checkout error:", error);
//     res.status(500).json(JsonErrorResponse("Internal server error"));
//   }
// });

router.post("/customerCheckout", verifyJWT, async (req, res) => {
  try {
    const { orderData } = req.body;

    console.log("data", orderData);
    console.log("Full data:", JSON.stringify(orderData, null, 2));


    if (!Array.isArray(orderData) || orderData.length === 0) {
      return res.status(400).json(JsonErrorResponse("Invalid order data"));
    }

    for (const OrderData of orderData) {
      const {
        merchant_id,
        customer_id,
        order_type,
        estimated_time,
        lagona_fee,
        order_total,
        address_id,
        order_note,
        order_fee,
        delivery_fee,
        order_details,
      } = OrderData;

      if (
        !merchant_id ||
        !customer_id ||
        !order_type ||
        !estimated_time ||
        lagona_fee === undefined ||
        order_total === undefined ||
        !address_id ||
        !Array.isArray(order_details) ||
        order_details.length === 0
      ) {
        return res
          .status(400)
          .json(JsonErrorResponse("All fields are required and order_details must be a non-empty array"));
      }

      const checkMerchantQuery = SelectStatement(
        "SELECT * FROM master_merchant WHERE mm_merchant_id = ?",
        [merchant_id]
      );
      const merchantExists = await Check(checkMerchantQuery);
      if (!merchantExists || merchantExists.length === 0) {
        return res.status(400).json(JsonErrorResponse("Merchant does not exist"));
      }

      const checkCustomerQuery = SelectStatement(
        "SELECT * FROM master_customer WHERE mc_customer_id = ?",
        [customer_id]
      );
      const customerExists = await Check(checkCustomerQuery);
      if (!customerExists || customerExists.length === 0) {
        return res.status(400).json(JsonErrorResponse("Customer does not exist"));
      }

      const checkAddressQuery = SelectStatement(
        "SELECT * FROM customer_address WHERE ca_address_id = ? AND ca_customer_id = ?",
        [address_id, customer_id]
      );
      const addressExists = await Check(checkAddressQuery);
      if (!addressExists || addressExists.length === 0) {
        return res.status(400).json(JsonErrorResponse("Address does not exist"));
      }

      for (const item of order_details) {
        if (!item.category || !item.product_id) {
          return res.status(400).json(JsonErrorResponse("Invalid order details format"));
        }

        let checkProductQuery;
        switch (item.category) {
          case "Item":
            checkProductQuery = SelectStatement(
              "SELECT * FROM menu_item WHERE mi_item_id = ?",
              [item.product_id]
            );
            break;
          case "Solo":
            checkProductQuery = SelectStatement(
              "SELECT * FROM menu_solo WHERE ms_solo_id = ?",
              [item.product_id]
            );
            break;
          case "Combo":
            checkProductQuery = SelectStatement(
              "SELECT * FROM menu_combo WHERE mc_combo_id = ?",
              [item.product_id]
            );
            break;
          case "Extras":
            checkProductQuery = SelectStatement(
              "SELECT * FROM menu_extras WHERE me_extra_id = ?",
              [item.product_id]
            );
            break;
          default:
            return res.status(400).json(JsonErrorResponse("Wrong category"));
        }

        const productExists = await Check(checkProductQuery);
        if (!productExists || productExists.length === 0) {
          return res.status(400).json(JsonErrorResponse(`Invalid product_id for category ${item.category}`));
        }
      }

      const orderCode = generateCode(5);
      const orderStatus = "Pending";
      const createDate = GetCurrentDatetime();

      const masterOrderData = {
        order_code: orderCode,
        merchant_id,
        customer_id,
        order_type,
        order_type_charge: 0.0,
        order_details: JSON.stringify(order_details),
        order_note: order_note || "",
        delivery_fee: delivery_fee || 0.0,
        order_fee: order_fee || 0.0,
        lagona_fee,
        order_total,
        order_status: orderStatus,
        payment_screenshots: "",
        address_id,
        estimated_time,
        order_placed: createDate,
      };

      const masterOrderSql = InsertStatement(
        "master_order",
        "mo",
        Object.keys(masterOrderData)
      );
      const masterOrderValues = [Object.values(masterOrderData)];

      InsertTable(masterOrderSql, masterOrderValues, async (err, result) => {
        if (err) {
          console.error("Error inserting into master_order:", err);
          return res.status(500).json(JsonErrorResponse("Failed to create order"));
        }

        const orderId = result[0].id;

        const orderDetailsData = order_details.map((item) => [
          orderId,
          item.category,
          item.product_id,
          item.quantity,
          "Pending",
          createDate,
        ]);

        const orderDetailsSql = InsertStatement("order_details", "od", [
          "order_id",
          "order_category",
          "product_id",
          "quantity",
          "status",
          "create_date",
        ]);

        InsertTable(orderDetailsSql, orderDetailsData, async (err) => {
          if (err) {
            console.error("Error inserting into order_details:", err);
            return res.status(500).json(JsonErrorResponse("Failed to add order details"));
          }

          let sql = `SELECT mm_fcm_token FROM master_merchant WHERE mm_merchant_id = '${merchant_id}'`;
          Select(sql, (err, result) => {
            if (err) {
              console.error(err);
              return res.json(JsonErrorResponse(err));
            }

            const merchantFcmToken = result[0]?.mm_fcm_token;
            console.log(merchantFcmToken);

            if (merchantFcmToken) {
              const message = {
                notification: {
                  title: "New Order Received",
                  body: `Order #${orderId} has been placed!`,
                },
                token: merchantFcmToken,
              };

              admin.messaging().send(message)
                .then(response => console.log(`✅ Notification sent for Order #${orderId}:`, response))
                .catch(error => console.error(`❌ Error sending notification for Order #${orderId}:`, error));
            }
          });

          res.json({
            success: true,
            message: "Order placed successfully",
            order_id: orderId,
          });
        });
      });
    }
  } catch (error) {
    console.error("Checkout error:", error);
    res.status(500).json(JsonErrorResponse("Internal server error"));
  }
});

router.post("/reOrderCheckout", verifyJWT, async (req, res) => {
  try {
    const { orderData, ReOrderId } = req.body;

    console.log("data", orderData);

    if (!Array.isArray(orderData) || orderData.length === 0) {
      return res.status(400).json(JsonErrorResponse("Invalid order data"));
    }

    for (const OrderData of orderData) {
      const {
        merchant_id,
        customer_id,
        order_type,
        estimated_time,
        lagona_fee,
        order_total,
        address_id,
        order_note,
        order_fee,
        delivery_fee,
        order_details,
      } = OrderData;

      if (
        !merchant_id ||
        !customer_id ||
        !order_type ||
        !estimated_time ||
        lagona_fee === undefined ||
        order_total === undefined ||
        !address_id ||
        !Array.isArray(order_details) ||
        order_details.length === 0
      ) {
        return res
          .status(400)
          .json(JsonErrorResponse("All fields are required and order_details must be a non-empty array"));
      }

      const checkMerchantQuery = SelectStatement(
        "SELECT * FROM master_merchant WHERE mm_merchant_id = ?",
        [merchant_id]
      );
      const merchantExists = await Check(checkMerchantQuery);
      if (!merchantExists || merchantExists.length === 0) {
        return res.status(400).json(JsonErrorResponse("Merchant does not exist"));
      }

      const checkCustomerQuery = SelectStatement(
        "SELECT * FROM master_customer WHERE mc_customer_id = ?",
        [customer_id]
      );
      const customerExists = await Check(checkCustomerQuery);
      if (!customerExists || customerExists.length === 0) {
        return res.status(400).json(JsonErrorResponse("Customer does not exist"));
      }

      const checkAddressQuery = SelectStatement(
        "SELECT * FROM customer_address WHERE ca_address_id = ? AND ca_customer_id = ?",
        [address_id, customer_id]
      );
      const addressExists = await Check(checkAddressQuery);
      if (!addressExists || addressExists.length === 0) {
        return res.status(400).json(JsonErrorResponse("Address does not exist"));
      }

      for (const item of order_details) {
        if (!item.category || !item.product_id) {
          return res.status(400).json(JsonErrorResponse("Invalid order details format"));
        }

        let checkProductQuery;
        switch (item.category) {
          case "Item":
            checkProductQuery = SelectStatement(
              "SELECT * FROM menu_item WHERE mi_item_id = ?",
              [item.product_id]
            );
            break;
          case "Solo":
            checkProductQuery = SelectStatement(
              "SELECT * FROM menu_solo WHERE ms_solo_id = ?",
              [item.product_id]
            );
            break;
          case "Combo":
            checkProductQuery = SelectStatement(
              "SELECT * FROM menu_combo WHERE mc_combo_id = ?",
              [item.product_id]
            );
            break;
          case "Extras":
            checkProductQuery = SelectStatement(
              "SELECT * FROM menu_extras WHERE me_extra_id = ?",
              [item.product_id]
            );
            break;
          default:
            return res.status(400).json(JsonErrorResponse("Wrong category"));
        }

        const productExists = await Check(checkProductQuery);
        if (!productExists || productExists.length === 0) {
          return res.status(400).json(JsonErrorResponse(`Invalid product_id for category ${item.category}`));
        }
      }

      const orderCode = generateCode(5);
      const orderStatus = "Pending";
      const createDate = GetCurrentDatetime();

      const masterOrderData = {
        order_code: orderCode,
        merchant_id,
        customer_id,
        order_type,
        order_type_charge: 0.0,
        order_details: JSON.stringify(order_details),
        order_note: order_note || "",
        delivery_fee: delivery_fee || 0.0,
        order_fee: order_fee || 0.0,
        lagona_fee,
        order_total,
        order_status: orderStatus,
        payment_screenshots: "",
        address_id,
        estimated_time,
      };

      const masterOrderSql = InsertStatement(
        "master_order",
        "mo",
        Object.keys(masterOrderData)
      );
      const masterOrderValues = [Object.values(masterOrderData)];

      InsertTable(masterOrderSql, masterOrderValues, async (err, result) => {
        if (err) {
          console.error("Error inserting into master_order:", err);
          return res.status(500).json(JsonErrorResponse("Failed to create order"));
        }

        const orderId = result[0].id;

        const orderDetailsData = order_details.map((item) => [
          orderId,
          item.category,
          item.product_id,
          item.quantity,
          "Pending",
          createDate,
        ]);

        const orderDetailsSql = InsertStatement("order_details", "od", [
          "order_id",
          "order_category",
          "product_id",
          "quantity",
          "status",
          "create_date",
        ]);

        InsertTable(orderDetailsSql, orderDetailsData, async (err) => {
          if (err) {
            console.error("Error inserting into order_details:", err);
            return res.status(500).json(JsonErrorResponse("Failed to add order details"));
          }

          let data = [];
          let columns = [];
          let arguments = [];

          const reOrderStatus = "Re Order";

          if (reOrderStatus) {
            data.push(reOrderStatus);
            columns.push("order_status");
          }

          if (ReOrderId) {
            data.push(ReOrderId);
            arguments.push("order_id");
          }

          let updateStatement = UpdateStatement(
            "master_order",
            "mo",
            columns,
            arguments
          );

          console.log(updateStatement, 'updatesql');


          Update(updateStatement, data, (err, result) => {
            if (err) console.error("Error: ", err);

            let sql = `SELECT mm_fcm_token FROM master_merchant WHERE mm_merchant_id = '${merchant_id}'`;
            Select(sql, (err, result) => {
              if (err) {
                console.error(err);
                return res.json(JsonErrorResponse(err));
              }

              const merchantFcmToken = result[0]?.mm_fcm_token;
              console.log(merchantFcmToken);

              if (merchantFcmToken) {
                const message = {
                  notification: {
                    title: "New Order Received",
                    body: `Order #${orderId} has been placed!`,
                  },
                  token: merchantFcmToken,
                };

                admin.messaging().send(message)
                  .then(response => console.log(`✅ Notification sent for Order #${orderId}:`, response))
                  .catch(error => console.error(`❌ Error sending notification for Order #${orderId}:`, error));
              }
            });
          });
          res.json({
            success: true,
            message: "Order placed successfully",
            order_id: orderId,
          });
        });
      });
    }
  } catch (error) {
    console.error("Checkout error:", error);
    res.status(500).json(JsonErrorResponse("Internal server error"));
  }
});

router.post("/addAddress", verifyJWT, async (req, res) => {
  try {
    const { customer_id, address, geo_code, latitude, longitude, type } =
      req.body;
    let create_date = GetCurrentDatetime();
    let status = "Active";

    let checkCustomerQuery = SelectStatement(
      "SELECT * FROM master_customer WHERE mc_customer_id=?",
      [customer_id]
    );

    let customerExists = await Check(checkCustomerQuery);
    if (!customerExists || customerExists.length === 0) {
      return res.json(JsonWarningResponse(MessageStatus.NOTEXISTCUSTOMER));
    }

    let checkStatement = SelectStatement(
      "SELECT * FROM customer_address WHERE ca_customer_id=? AND ca_latitude=? AND ca_longitude=?",
      [customer_id, latitude, longitude]
    );

    let addressExists = await Check(checkStatement);
    if (addressExists && addressExists.length > 0) {
      return res.json(JsonWarningResponse(MessageStatus.EXIST));
    }
    let sql = InsertStatement("customer_address", "ca", [
      "customer_id",
      "address",
      "geo_code",
      "latitude",
      "longitude",
      "type",
      "status",
      "create_date",
    ]);

    let data = [
      [
        customer_id,
        address,
        geo_code,
        latitude,
        longitude,
        type,
        status,
        create_date,
      ],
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

router.post("/viewAddress", verifyJWT, (req, res) => {
  try {
    let customer_id = req.body.customer_id;
    let sql = `SELECT * FROM customer_address
    WHERE ca_customer_id = '${customer_id}'`;

    Select(sql, (err, result) => {
      if (err) {
        console.error(err);
        res.json(JsonErrorResponse(err));
      }
      if (result != 0) {
        let data = DataModeling(result, "ca_");
        res.json(JsonDataResponse(data));
      } else {
        res.json(JsonDataResponse(result));
      }
    });
  } catch (error) {
    res.json(JsonErrorResponse(error));
  }
});

router.post("/getPaymentQrCode", verifyJWT, async (req, res) => {
  try {
    let order_id = req.body.order_id;

    let sql = `
    	SELECT 
      mm_business_name,
      mm_payment_qr_code,
      mm_merchant_code,
      mm_gcash_number,
      mm_gcash_name,
      mo_order_total as mm_total,
      ort_del_fee as mm_del_fee
      FROM master_merchant
      INNER JOIN master_order ON master_merchant.mm_merchant_id = mo_merchant_id
      INNER JOIN order_riders_table ON master_order.mo_order_id = ort_order_id
      WHERE mm_merchant_id = mo_merchant_id
      AND mo_order_id = ort_order_id
      AND mo_order_id = '${order_id}'
      AND mo_order_status = 'To Be Paid'`;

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

// router.put("/sendPayment", verifyJWT, (req, res) => {
//   try {
//     const { order_id, payment_screenshots } = req.body;
//     let paid_date = GetCurrentDatetime();
//     let status = "To Approved";

//     if (!order_id || !payment_screenshots) {
//       return res.json(
//         JsonErrorResponse("Order ID and payment screenshots are required.")
//       );
//     }

//     const checkQuery = `
//       SELECT mo_payment_screenshots, mo_paid_date, mo_order_status
//       FROM master_order
//       WHERE mo_order_id = '${order_id}'`;

//     Select(checkQuery, (err, result) => {
//       if (err) {
//         console.error("Error: ", err);
//         return res.json(JsonErrorResponse(err));
//       }

//       if (result.length === 0) {
//         return res.json(JsonErrorResponse("Order not found."));
//       }

//       const order = result[0];

//       if (order.mo_order_status !== "To Be Paid") {
//         return res.json(
//           JsonWarningResponse("Order status must be 'To Be Paid' before submitting payment.")
//         );
//       }

//       if (order.mo_payment_screenshots || order.mo_paid_date) {
//         return res.json(
//           JsonWarningResponse("Payment has already been made for this order.")
//         );
//       }

//       let data = [];
//       let columns = [];
//       let arguments = [];

//       if (paid_date) {
//         data.push(paid_date);
//         columns.push("paid_date");
//       }

//       if (status) {
//         data.push(status);
//         columns.push("order_status");
//       }

//       if (payment_screenshots) {
//         data.push(payment_screenshots);
//         columns.push("payment_screenshots");
//       }

//       if (order_id) {
//         data.push(order_id);
//         arguments.push("order_id");
//       }

//       let updateStatement = UpdateStatement(
//         "master_order",
//         "mo",
//         columns,
//         arguments
//       );

//       Update(updateStatement, data, (err, result) => {
//         if (err) {
//           console.error("Error: ", err);
//           return res.json(JsonErrorResponse(err));
//         }
//         res.json(JsonSuccess());
//       });
//     });
//   } catch (error) {
//     console.log(error);
//     res.json(JsonErrorResponse(error));
//   }
// });

router.put("/sendPayment", verifyJWT, (req, res) => {
  try {
    const { order_id, payment_screenshots } = req.body;
    let paid_date = GetCurrentDatetime();
    let status = "To Approved";

    if (!order_id || !payment_screenshots) {
      return res.json(
        JsonErrorResponse("Order ID and payment screenshots are required.")
      );
    }

    const checkQuery = `
      SELECT mo_payment_screenshots, mo_paid_date, mo_order_status
      FROM master_order
      WHERE mo_order_id = '${order_id}'`;

    Select(checkQuery, (err, result) => {
      if (err) {
        console.error("Error: ", err);
        return res.json(JsonErrorResponse(err));
      }

      if (result.length === 0) {
        return res.json(JsonErrorResponse("Order not found."));
      }

      const order = result[0];

      if (order.mo_order_status !== "To Be Paid") {
        return res.json(
          JsonWarningResponse("Order status must be 'To Be Paid' before submitting payment.")
        );
      }

      if (order.mo_payment_screenshots || order.mo_paid_date) {
        return res.json(
          JsonWarningResponse("Payment has already been made for this order.")
        );
      }

      let data1 = [];
      let columns1 = [];
      let arguments1 = [];

      if (paid_date) {
        data1.push(paid_date);
        columns1.push("paid_date");
      }

      if (status) {
        data1.push(status);
        columns1.push("order_status");
      }

      if (payment_screenshots) {
        data1.push(payment_screenshots);
        columns1.push("payment_screenshots");
      }

      if (order_id) {
        data1.push(order_id);
        arguments1.push("order_id");
      }

      let updateStatement1 = UpdateStatement("master_order", "mo", columns1, arguments1);

      Update(updateStatement1, data1, (err, result1) => {
        if (err) {
          console.error("Error updating master_order: ", err);
          return res.json(JsonErrorResponse(err));
        }

        let data2 = [];
        let columns2 = [];
        let arguments2 = [];

        const payment_status = "Payment Pending";


        if (payment_status) {
          data2.push(payment_status);
          columns2.push("status");
        }

        if (order_id) {
          data2.push(order_id);
          arguments2.push("order_id");
        }

        let updateStatement2 = UpdateStatement("payment_buffer", "pb", columns2, arguments2);

        Update(updateStatement2, data2, (err, result2) => {
          if (err) {
            console.error("Error updating payment_buffer: ", err);
            return res.json(JsonErrorResponse("Payment submitted, but failed to update payment buffer."));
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

router.put("/viewDelFee", verifyJWT, (req, res) => {
  try {
    const { order_id, payment_screenshots } = req.body;
    let paid_date = req.body.paid_date;

    if (!order_id || !payment_screenshots) {
      return res.json(
        JsonErrorResponse("Order ID and payment screenshots are required.")
      );
    }

    const checkQuery = `
      SELECT mo_payment_screenshots, mo_paid_date
      FROM master_order
      WHERE mo_order_id = '${order_id}'`;

    Select(checkQuery, (err, result) => {
      if (err) {
        console.error("Error: ", err);
        return res.json(JsonErrorResponse(err));
      }

      if (result.length === 0) {
        return res.json(JsonErrorResponse("Order not found."));
      }

      const order = result[0];

      if (order.mo_payment_screenshots || order.mo_paid_date) {
        return res.json(
          JsonWarningResponse("Payment has already been made for this order.")
        );
      }

      let data = [];
      let columns = [];
      let arguments = [];

      if (paid_date) {
        data.push(paid_date);
        columns.push("paid_date");
      }

      if (payment_screenshots) {
        data.push(payment_screenshots);
        columns.push("payment_screenshots");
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
        res.json(JsonSuccess());
      });
    });
  } catch (error) {
    console.log(error);
    res.json(JsonErrorResponse(error));
  }
});

// router.post("/calculateDeliveryFee", verifyJWT, async (req, res) => {
//   try {
//     const { merchant_id, address_id } = req.body;

//     console.log(req.body, 'data');


//     if (!merchant_id || !address_id) {
//       return res.status(400).json({
//         success: false,
//         status: 400,
//         message: "Merchant ID and Customer ID are required.",
//       });
//     }

//     console.log(req.body, 'data');


//     const merchantQuery = `SELECT mm_latitude, mm_longitude FROM master_merchant WHERE mm_merchant_id = '${merchant_id}'`;
//     const customerQuery = `SELECT ca_latitude, ca_longitude FROM customer_address WHERE ca_address_id = '${address_id}'`;

//     Select(merchantQuery, (merchantErr, merchantResult) => {
//       if (merchantErr) {
//         console.error("Merchant Query Error: ", merchantErr);
//         return res.status(500).json({ status: 500, msg: "Database Error", error: merchantErr });
//       }
//       if (!merchantResult.length) {
//         return res.status(404).json({ status: 404, msg: "Merchant not found." });
//       }

//       Select(customerQuery, async (customerErr, customerResult) => {
//         if (customerErr) {
//           console.error("Customer Query Error: ", customerErr);
//           return res.status(500).json({ status: 500, msg: "Database Error", error: customerErr });
//         }
//         if (!customerResult.length) {
//           return res.status(404).json({ status: 404, msg: "Customer Address not found." });
//         }

//         const { mm_latitude, mm_longitude } = merchantResult[0];
//         const { ca_latitude, ca_longitude } = customerResult[0];

//         if (!mm_latitude || !mm_longitude || !ca_latitude || !ca_longitude) {
//           return res.status(400).json({ status: 400, msg: "Invalid coordinates." });
//         }

//         console.log(mm_latitude, mm_longitude, ca_latitude, ca_longitude);

//         const googleApiKey = GOOGLE_API_KEY;
//         const googleMapsUrl = "https://routes.googleapis.com/directions/v2:computeRoutes";

//         const requestBody = {
//           origin: {
//             location: {
//               latLng: { latitude: parseFloat(mm_latitude), longitude: parseFloat(mm_longitude) },
//             },
//           },
//           destination: {
//             location: {
//               latLng: { latitude: parseFloat(ca_latitude), longitude: parseFloat(ca_longitude) },
//             },
//           },
//           travelMode: "DRIVE",
//         };

//         try {
//           const response = await axios.post(googleMapsUrl, requestBody, {
//             headers: {
//               "Content-Type": "application/json",
//               "X-Goog-Api-Key": googleApiKey,
//               "X-Goog-FieldMask": "routes.distanceMeters,routes.duration",
//             },
//           });

//           const route = response.data.routes[0];

//           if (route && route.distanceMeters != null) {
//             const distanceMeters = route.distanceMeters;
//             const distanceKm = (distanceMeters / 1000).toFixed(1); 

//             console.log(`Distance: ${distanceKm} km (${distanceMeters} m)`);
//           } else {
//             console.log("No route data available.");
//           }

//           if (!response.data.routes || response.data.routes.length === 0) {
//             return res.status(400).json({ status: 400, msg: "No route found between merchant and customer." });
//           }

//           const distanceMeters = response.data.routes[0].distanceMeters;
//           const distanceKm = distanceMeters / 1000;
//           const durationSeconds = parseInt(response.data.routes[0].duration.replace("s", ""), 10);
//           const estimatedTimeMinutes = Math.ceil(durationSeconds / 60);

//           const deliveryFee = calculateDeliveryFee(distanceKm);

//           return res.status(200).json({
//             status: 200,
//             msg: "success",
//             data: [
//               {
//                 distance: distanceKm.toFixed(2),
//                 estimated_time: `${estimatedTimeMinutes} mins`,
//                 delivery_fee: deliveryFee.toFixed(2),
//               },
//             ],
//           });

//         } catch (error) {
//           console.error("Google Routes API Error:", error.response?.data || error.message);
//           return res.status(500).json({ status: 500, msg: "Error fetching route data", error: error.message });
//         }
//       });
//     });
//   } catch (error) {
//     console.error("Error:", error);
//     return res.status(500).json({ status: 500, msg: "Internal Server Error", error: error.message });
//   }
// });

router.post("/calculateDeliveryFee", verifyJWT, async (req, res) => {
  try {
    const { merchant_id, address_id } = req.body;

    if (!merchant_id || !address_id) {
      return res.status(400).json({
        success: false,
        status: 400,
        message: "Merchant ID and Customer ID are required.",
      });
    }

    const merchantQuery = `SELECT mm_latitude, mm_longitude FROM master_merchant WHERE mm_merchant_id = '${merchant_id}'`;
    const customerQuery = `SELECT ca_latitude, ca_longitude FROM customer_address WHERE ca_address_id = '${address_id}'`;

    Select(merchantQuery, (merchantErr, merchantResult) => {
      if (merchantErr) {
        console.error("Merchant Query Error: ", merchantErr);
        return res.status(500).json({ status: 500, msg: "Database Error", error: merchantErr });
      }
      if (!merchantResult.length) {
        return res.status(404).json({ status: 404, msg: "Merchant not found." });
      }

      Select(customerQuery, async (customerErr, customerResult) => {
        if (customerErr) {
          console.error("Customer Query Error: ", customerErr);
          return res.status(500).json({ status: 500, msg: "Database Error", error: customerErr });
        }
        if (!customerResult.length) {
          return res.status(404).json({ status: 404, msg: "Customer Address not found." });
        }

        const { mm_latitude, mm_longitude } = merchantResult[0];
        const { ca_latitude, ca_longitude } = customerResult[0];

        if (!mm_latitude || !mm_longitude || !ca_latitude || !ca_longitude) {
          return res.status(400).json({ status: 400, msg: "Invalid coordinates." });
        }

        const googleApiKey = GOOGLE_API_KEY;
        const googleMapsUrl = "https://routes.googleapis.com/directions/v2:computeRoutes";

        const requestBody = {
          origin: {
            location: {
              latLng: {
                latitude: parseFloat(mm_latitude),
                longitude: parseFloat(mm_longitude),
              },
            },
          },
          destination: {
            location: {
              latLng: {
                latitude: parseFloat(ca_latitude),
                longitude: parseFloat(ca_longitude),
              },
            },
          },
          travelMode: "TWO_WHEELER",
          routingPreference: "TRAFFIC_UNAWARE",
          routeModifiers: {
            avoidHighways: true,
            avoidTolls: true,
            avoidFerries: true,
          },
        };

        try {
          const response = await axios.post(googleMapsUrl, requestBody, {
            headers: {
              "Content-Type": "application/json",
              "X-Goog-Api-Key": googleApiKey,
              "X-Goog-FieldMask": "routes.distanceMeters,routes.duration",
            },
          });

          const route = response.data.routes?.[0];
          if (!route || route.distanceMeters == null || !route.duration) {
            return res.status(400).json({ status: 400, msg: "No route found between merchant and customer." });
          }

          const distanceMeters = route.distanceMeters;
          const distanceKm = distanceMeters / 1000;
          const durationSeconds = parseInt(route.duration.replace("s", ""), 10);
          const estimatedTimeMinutes = Math.ceil(durationSeconds / 60);
          const deliveryFee = calculateDeliveryFee(distanceKm);

          console.log("🚗 Google Routes API Result:");
          console.log(`📏 Distance: ${distanceMeters} meters (${distanceKm.toFixed(2)} km)`);
          console.log(`⏱ Duration: ${Math.floor(durationSeconds / 60)} mins ${durationSeconds % 60} secs`);

          return res.status(200).json({
            status: 200,
            msg: "success",
            data: [
              {
                distance: distanceKm.toFixed(2),
                estimated_time: `${estimatedTimeMinutes} mins`,
                delivery_fee: deliveryFee.toFixed(2),
              },
            ],
          });

        } catch (error) {
          console.error("Google Routes API Error:", error.response?.data || error.message);
          return res.status(500).json({ status: 500, msg: "Error fetching route data", error: error.message });
        }
      });
    });
  } catch (error) {
    console.error("Error:", error);
    return res.status(500).json({ status: 500, msg: "Internal Server Error", error: error.message });
  }
});


router.post("/loadUpcomingOrder", verifyJWT, (req, res) => {
  try {
    const { customer_id } = req.body;
    let sql = `
    SELECT 
    mo_order_id as mm_order_id,
    mm_business_name as mm_buisness_name,
    mo_order_total as mm_total,
    mo_order_status as mm_status
    FROM master_order
    INNER JOIN master_merchant ON master_order.mo_merchant_id = mm_merchant_id
    WHERE mo_customer_id = '${customer_id}'
    AND mo_order_status != 'Order Complete'
    AND mo_order_status != 'Re Order'`;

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

router.post("/countUpcomingOrder", verifyJWT, (req, res) => {
  try {
    const { customer_id } = req.body;
    let sql = `
    SELECT COUNT(*) AS mm_count
    FROM master_order
    INNER JOIN master_merchant ON master_order.mo_merchant_id = mm_merchant_id
    WHERE mo_customer_id = '${customer_id}'
    AND mo_order_status != 'Order Complete'
    AND mo_order_status != 'Re Order'`;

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

router.post("/detailsUpcomingOrder", verifyJWT, (req, res) => {
  try {
    const { order_id } = req.body;

    let sql = `
      SELECT 
          mo.mo_order_id AS mo_order_id,
          mo.mo_order_code AS mo_order_code,
          mm.mm_business_name AS mo_merchant_name,
          CONCAT(mr.mr_first_name, ' ', mr.mr_last_name) AS mo_rider_name,
          mr.mr_latitude AS mo_rider_latitude,
          mr.mr_longitude AS mo_rider_longitude,
          ca.ca_latitude AS mo_customer_latitude,
          ca.ca_longitude AS mo_customer_longitude,
          mo.mo_order_status as mo_order_status
      FROM master_order mo
      LEFT JOIN master_merchant mm ON mo.mo_merchant_id = mm.mm_merchant_id
      LEFT JOIN order_riders_table ort ON mo.mo_order_id = ort.ort_order_id
      LEFT JOIN master_rider mr ON ort.ort_rider_id = mr.mr_rider_id
      LEFT JOIN customer_address ca ON mo.mo_address_id = ca.ca_address_id
      WHERE mo.mo_order_id = '${order_id}'
      ORDER BY mo.mo_order_id ASC
      LIMIT 1`;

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

router.post("/laodCancelled", (req, res) => {
  try {
    const {
      customer_id,
      order_id
    } = req.body;
    let sql = `SELECT 
        mo.co_order_id AS od_order_id,
        mo.co_merchant_id as od_merchant_id,
        od.od_order_category,
        od.od_quantity,
        od.od_status,
        DATE_FORMAT(od.od_create_date, '%d-%m-%Y %H:%i:%s') AS od_create_date,
		    COALESCE(mi.mi_item_id, mc.mc_combo_id, ms.ms_solo_id, me.me_extra_id) AS od_product_id,
        COALESCE(mi.mi_item_image, mc.mc_meal_image, ms.ms_meal_image, me.me_extra_image) AS od_product_image,
        COALESCE(mi.mi_item_name, mc.mc_combo_name, ms.ms_solo_name, me.me_extra_name) AS od_product_name,
       CAST(COALESCE(mi.mi_item_price, mc.mc_price, ms.ms_price, me.me_extra_price) AS SIGNED) AS od_product_price
    FROM order_details od
    INNER JOIN canceled_orders mo ON od.od_order_id = mo.co_order_id
    LEFT JOIN menu_item mi ON od.od_order_category = 'Item' AND od.od_product_id = mi.mi_item_id
    LEFT JOIN menu_combo mc ON od.od_order_category = 'Combo' AND od.od_product_id = mc.mc_combo_id
    LEFT JOIN menu_solo ms ON od.od_order_category = 'Solo' AND od.od_product_id = ms.ms_solo_id
    LEFT JOIN menu_extras me ON od.od_order_category = 'Extras' AND od.od_product_id = me.me_extra_id
    WHERE mo.co_customer_id = '${customer_id}'
    AND mo.co_order_id = '${order_id}'
    AND mo.co_order_status = 'Cancelled'`;

    Select(sql, (err, result) => {
      if (err) {
        console.error(err);
        res.json(JsonErrorResponse(err));
      }
      if (result != 0) {
        let data = DataModeling(result, "od_");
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

router.post("/calculateDeliveryFeeCancel", verifyJWT, async (req, res) => {
  try {
    const { address_id } = req.body;

    console.log(req.body, 'data');


    if (!merchant_id || !address_id) {
      return res.status(400).json({
        success: false,
        status: 400,
        message: "Merchant ID and Customer ID are required.",
      });
    }

    console.log(req.body, 'data');


    const merchantQuery = `SELECT mm_latitude, mm_longitude FROM master_merchant WHERE mm_merchant_id = '${merchant_id}'`;
    const customerQuery = `SELECT ca_latitude, ca_longitude FROM customer_address WHERE ca_address_id = '${address_id}'`;

    Select(merchantQuery, (merchantErr, merchantResult) => {
      if (merchantErr) {
        console.error("Merchant Query Error: ", merchantErr);
        return res.status(500).json({ status: 500, msg: "Database Error", error: merchantErr });
      }
      if (!merchantResult.length) {
        return res.status(404).json({ status: 404, msg: "Merchant not found." });
      }

      Select(customerQuery, async (customerErr, customerResult) => {
        if (customerErr) {
          console.error("Customer Query Error: ", customerErr);
          return res.status(500).json({ status: 500, msg: "Database Error", error: customerErr });
        }
        if (!customerResult.length) {
          return res.status(404).json({ status: 404, msg: "Customer Address not found." });
        }

        const { mm_latitude, mm_longitude } = merchantResult[0];
        const { ca_latitude, ca_longitude } = customerResult[0];

        if (!mm_latitude || !mm_longitude || !ca_latitude || !ca_longitude) {
          return res.status(400).json({ status: 400, msg: "Invalid coordinates." });
        }

        console.log(mm_latitude, mm_longitude, ca_latitude, ca_longitude);

        const googleApiKey = GOOGLE_API_KEY;
        const googleMapsUrl = "https://routes.googleapis.com/directions/v2:computeRoutes";

        const requestBody = {
          origin: {
            location: {
              latLng: { latitude: parseFloat(mm_latitude), longitude: parseFloat(mm_longitude) },
            },
          },
          destination: {
            location: {
              latLng: { latitude: parseFloat(ca_latitude), longitude: parseFloat(ca_longitude) },
            },
          },
          travelMode: "DRIVE",
        };

        try {
          const response = await axios.post(googleMapsUrl, requestBody, {
            headers: {
              "Content-Type": "application/json",
              "X-Goog-Api-Key": googleApiKey,
              "X-Goog-FieldMask": "routes.distanceMeters,routes.duration",
            },
          });

          console.log("Google Routes API Response:", response.data);

          if (!response.data.routes || response.data.routes.length === 0) {
            return res.status(400).json({ status: 400, msg: "No route found between merchant and customer." });
          }

          const distanceMeters = response.data.routes[0].distanceMeters;
          const distanceKm = distanceMeters / 1000;
          const durationSeconds = parseInt(response.data.routes[0].duration.replace("s", ""), 10);
          const estimatedTimeMinutes = Math.ceil(durationSeconds / 60);

          const deliveryFee = calculateDeliveryFee(distanceKm);

          return res.status(200).json({
            status: 200,
            msg: "success",
            data: [
              {
                distance: distanceKm.toFixed(2),
                estimated_time: `${estimatedTimeMinutes} mins`,
                delivery_fee: deliveryFee.toFixed(2),
              },
            ],
          });

        } catch (error) {
          console.error("Google Routes API Error:", error.response?.data || error.message);
          return res.status(500).json({ status: 500, msg: "Error fetching route data", error: error.message });
        }
      });
    });
  } catch (error) {
    console.error("Error:", error);
    return res.status(500).json({ status: 500, msg: "Internal Server Error", error: error.message });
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

function calculateDeliveryFee(distance) {
  const baseFee = 65.0;
  const additionalFeePerKm = 10.0;
  return distance <= 1
    ? baseFee
    : baseFee + Math.ceil(distance - 1) * additionalFeePerKm;
}

// function calculateHaversineDistance(lat1, lon1, lat2, lon2) {
//   const toRad = (value) => (value * Math.PI) / 180;
//   const R = 6371;
//   const dLat = toRad(lat2 - lat1);
//   const dLon = toRad(lon2 - lon1);
//   const a =
//     Math.sin(dLat / 2) * Math.sin(dLat / 2) +
//     Math.cos(toRad(lat1)) *
//     Math.cos(toRad(lat2)) *
//     Math.sin(dLon / 2) *
//     Math.sin(dLon / 2);
//   const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
//   return R * c;
// }


// router.post("/calculateDeliveryFee", verifyJWT, (req, res) => {
//   try {
//     const { merchant_id, address_id } = req.body;

//     if (!merchant_id || !address_id) {
//       return res.status(400).json({
//         success: false,
//         status: 400,
//         message: "Merchant ID and Customer ID are required.",
//       });
//     }

//     const merchantQuery = `SELECT mm_latitude, mm_longitude FROM master_merchant WHERE mm_merchant_id = '${merchant_id}'`;
//     const customerQuery = `SELECT ca_latitude, ca_longitude FROM customer_address WHERE ca_address_id = '${address_id}'`;

//     Select(merchantQuery, (merchantErr, merchantResult) => {
//       if (merchantErr) {
//         console.error("Merchant Query Error: ", merchantErr);
//         return res.status(500).json({
//           status: 500,
//           msg: "Database Error",
//           error: merchantErr,
//         });
//       }
//       if (!merchantResult.length) {
//         return res.status(404).json({
//           status: 404,
//           msg: "Merchant not found.",
//         });
//       }

//       Select(customerQuery, (customerErr, customerResult) => {
//         if (customerErr) {
//           console.error("Customer Query Error: ", customerErr);
//           return res.status(500).json({
//             status: 500,
//             msg: "Database Error",
//             error: customerErr,
//           });
//         }
//         if (!customerResult.length) {
//           return res.status(404).json({
//             status: 404,
//             msg: "Customer Address not found.",
//           });
//         }

//         const { mm_latitude, mm_longitude } = merchantResult[0];
//         const { ca_latitude, ca_longitude } = customerResult[0];

//         if (!mm_latitude || !mm_longitude || !ca_latitude || !ca_longitude) {
//           return res.status(400).json({
//             status: 400,
//             msg: "Invalid coordinates.",
//           });
//         }

//         const distance = calculateHaversineDistance(
//           parseFloat(mm_latitude),
//           parseFloat(mm_longitude),
//           parseFloat(ca_latitude),
//           parseFloat(ca_longitude)
//         );

//         const deliveryFee = calculateDeliveryFee(distance);

//         return res.status(200).json({
//           status: 200,
//           msg: "success",
//           data: [
//             {
//               distance: distance.toFixed(2),
//               delivery_fee: deliveryFee.toFixed(2),
//             },
//           ],
//         });
//       });
//     });
//   } catch (error) {
//     console.error("Error:", error);
//     return res.status(500).json({
//       status: 500,
//       msg: "Internal Server Error",
//       error: error.message,
//     });
//   }
// });


//#endregion
