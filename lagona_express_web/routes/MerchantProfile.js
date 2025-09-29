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
const { EncrypterString, DecrypterString } = require("./repository/crytography");
const e = require("express");
var router = express.Router();
//const currentDate = moment();

/* GET home page. */
router.get("/", function (req, res, next) {
  MerchantValidator(req, res, "MerchantProfileLayout");
});

module.exports = router;

router.get("/load", (req, res) => {
  try {
    let merchant_id = req.session.merchant_id;
    let sql = `SELECT
    mm_merchant_code,
    mm_business_name,
    mm_merchant_fullname,
    mm_mobile,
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

router.get("/getmerchant", (req, res) => {
  try {
    let merchant_id = req.session.merchant_id;
    let sql = `SELECT 
    * ,
    DATE_FORMAT(mm_create_date, '%Y-%m-%d %H:%i:%s') as mm_create_date
    FROM master_merchant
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

router.put("/edit", (req, res) => {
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
        buisnessEmail,
        buisnessUsername,
        buisnessPassword,
        businessLogo,
        base64StringQr
      } = req.body;

      let merchant_id = req.session.merchant_id;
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


