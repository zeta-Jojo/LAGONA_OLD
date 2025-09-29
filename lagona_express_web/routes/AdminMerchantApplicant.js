const mysql = require("./repository/lagonaDb");
//const moment = require('moment');
var express = require("express");
const { AdminValidator } = require("./controller/middleware");
const sendMail = require("./utility/mailer");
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
const { EncrypterString, DecrypterString } = require("./repository/crytography");
const e = require("express");
var router = express.Router();
//const currentDate = moment();

/* GET home page. */
router.get("/", function (req, res, next) {
  AdminValidator(req, res, "AdminMerchantApplicantLayout");
});

module.exports = router;

router.get("/load", (req, res) => {
  try {
    let sql = `SELECT 
    mr_merchant_id,
    mr_business_name,
    mr_mobile,
    mr_email,
    mr_merchant_type
    FROM merchant_registration
    WHERE mr_status = 'Pending'`;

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
    res.json(JsonErrorResponse(error))
  }
});

router.get('/registrationStatus', (req, res) => {
  try {
    let sql = `SELECT
    rs_merchant 
    FROM registration_settings`;

    Select(sql, (err, result) => {
      if (err) {
        console.error(err);
        res.json(JsonErrorResponse(err));
      }
      if (result != 0) {
        let data = DataModeling(result, "rs_");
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

router.put("/editRegistrationStatus", (req, res) => {
  try {
    const selectSql = `SELECT rs_merchant FROM registration_settings WHERE rs_id = 1`;
    Select(selectSql, (err, result) => {
      if (err) {
        console.error("Select error:", err);
        return res.status(500).json(JsonErrorResponse(err));
      }

      if (!result || result.length === 0) {
        return res.status(404).json(JsonErrorResponse(new Error("Record not found")));
      }

      const currentStatus = result[0].rs_merchant;
      const newStatus = currentStatus === 1 ? 0 : 1;

      const columns = ["merchant", "updatedAt"];
      const args = ["id"];

      const data = [newStatus, GetCurrentDatetime(), 1];

      let updateStatement = UpdateStatement(
        "registration_settings",
        "rs",
        columns,
        args
      );

      Update(updateStatement, data, (err, result) => {
        if (err) {
          console.error("Update error:", err);
          return res.status(500).json(JsonErrorResponse(err));
        }
        return res.json(JsonSuccess(`rs_merchant toggled to ${newStatus}`));
      });
    });
  } catch (error) {
    console.error("Unexpected error:", error);
    return res.status(500).json(JsonErrorResponse(error));
  }
});

router.post("/viewmerchant", (req, res) => {
  try {
    let merchant_id = req.body.merchant_id;
    let sql = `SELECT 
    * 
    FROM merchant_registration
    WHERE mr_merchant_id = '${merchant_id}'`;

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
    res.json(JsonErrorResponse(error));
  }
});

router.post("/getmerchant", (req, res) => {
  try {
    let merchant_id = req.body.merchant_id;
    let sql = `SELECT 
    * 
    FROM merchant_registration
    WHERE mr_merchant_id = '${merchant_id}'`;

    Select(sql, (err, result) => {
      if (err) {
        console.error(err);
        return res.json(JsonErrorResponse(err));
      }

      if (result.length > 0) {
        let data = DataModeling(result, "mr_");

        //data[0].password = DecrypterString(data[0].password);

        return res.json(JsonDataResponse(data));
      } else {
        return res.json(JsonDataResponse([]));
      }
    });
  } catch (error) {
    return res.json(JsonErrorResponse(error));
  }
});

router.post("/approve_merchants", (req, res) => {
  try {
    let status = "Active";
    let createddate = GetCurrentDatetime();
    let create_by = req.session.fullname;
    const {
      merchat_applicant_id,
      merchant_type,
      business_name,
      merchant_owner,
      business_branch,
      merchant_address,
      latitude,
      longitude,
      qr_code,
      email,
      phone_number,
      logo,
      username,
      password,
    } = req.body;
    let merchant_code = generateCode(10);
    let application_status = "Aprroved";

    let encrypted = EncrypterString(password);

    let sql = InsertStatement("master_merchant", "mm", [
      "merchant_type",
      "merchant_code",
      "merchant_fullname",
      "business_name",
      "business_branch",
      "merchant_address",
      "latitude",
      "longitude",
      "mobile",
      "email",
      "username",
      "password",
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
        latitude,
        longitude,
        phone_number,
        email,
        username,
        encrypted,
        logo,
        qr_code,
        status,
        create_by,
        createddate,
      ],
    ];

    let checkStatement = SelectStatement(
      "select * from master_merchant where mm_business_name=? and mm_business_branch=? and mm_merchant_type=?",
      [business_name, business_branch, merchant_type]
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
            let arguments = [];

            if (application_status) {
              data.push(application_status);
              columns.push("status");
            }

            if (merchat_applicant_id) {
              data.push(merchat_applicant_id);
              arguments.push("merchant_id");
            }

            let updateStatement = UpdateStatement(
              "merchant_registration",
              "mr",
              columns,
              arguments
            );

            Update(updateStatement, data, (err, result) => {
              if (err) {
                console.error("Error: ", err);
                return res.status(500).json({ success: false, message: "Update failed" });
              }

              (async () => {
                try {
                  await sendMail(
                    email,
                    "Congratilations! you are now a merchant your username and password is",
                    `username: ${username} password: ${password}`
                  );
                  console.log("OTP sent to email: " + email);
                } catch (error) {
                  console.error("Error sending OTP email:", error);
                }

                res.json(JsonSuccess());
              })();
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





