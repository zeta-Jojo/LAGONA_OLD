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
} = require("./repository/customhelper");
const { DataModeling } = require("./model/lagonaDb");
const { HubStationLogin } = require("./repository/helper");
const { EncrypterString, Encrypter } = require("./repository/crytography");
const sendMail = require("./utility/mailer");
var router = express.Router();
module.exports = router;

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

router.post("/registerMerchant", async (req, res) => {
  try {
    const {
      merchant_type,
      merchant_fullname,
      business_name,
      business_branch,
      merchant_address,
      mobile,
      email,
      qr_code,
      logo,
      gcash_number,
      gcash_name,
    } = req.body;

    const application_status = "Pending";

    // ✅ Utility function to clean Base64 prefix
    const stripBase64Prefix = (dataUrl) => {
      if (!dataUrl) return null;
      const parts = dataUrl.split(',');
      return parts.length > 1 ? parts[1] : dataUrl;
    };

    const cleanQrCode = stripBase64Prefix(qr_code);
    const cleanLogo = stripBase64Prefix(logo);

    const sql = InsertStatement("merchant_registration", "mr", [
      "merchant_type",
      "merchant_fullname",
      "business_name",
      "business_branch",
      "merchant_address",
      "mobile",
      "email",
      "payment_qr_code",
      "logo",
      "gcash_number",
      "gcash_name",
      "status",
    ]);

    const data = [[
      merchant_type,
      merchant_fullname,
      business_name,
      business_branch,
      merchant_address,
      mobile,
      email,
      cleanQrCode,
      cleanLogo,
      gcash_number,
      gcash_name,
      application_status,
    ]];

    const checkEmail = SelectStatement(
      "SELECT * FROM merchant_registration WHERE mr_mobile = ?",
      [email]
    );

    const checkStatement = SelectStatement(
      "SELECT * FROM master_merchant WHERE mm_business_name = ? AND mm_business_branch = ? AND mm_merchant_type = ?",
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
            JsonWarningResponse(MessageStatus.EXIST, MessageStatus.EXISTMERCHANT)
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
              "Wait for the Admin to approve your account"
            );
            console.log("OTP sent to email: " + email);
          } catch (error) {
            console.error("Error sending email:", error);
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