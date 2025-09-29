const mysql = require("./repository/lagonaDb");
//const moment = require('moment');
var express = require("express");
const { AdminValidator } = require("./controller/middleware");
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
  AdminValidator(req, res, "AdminMerchantHubLayout");
});

module.exports = router;



router.get("/loadMerchantHub", (req, res) => {
  try {
    let sql = `	SELECT
    mm_merchant_id,
    mm_merchant_code,
    mm_merchant_type,
    mm_business_name,
    msh_hub_name as mm_hub_name
    FROM master_merchant
    LEFT JOIN master_hub_station ON master_merchant.mm_hub_id = msh_hub_id`;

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
    res.json(JsonErrorResponse)
  }
});


router.post("/getMerchant", (req, res) => {
  try {
    const { merchant_id } = req.body;
    let sql = `SELECT 
      mm_merchant_id,
      mm_merchant_code,
      mm_logo,
      msh_hub_name as mm_hub_name,
      msh_hub_id as mm_hub_id,
      msh_hub_code as mm_hub_code,
      mm_business_name
      FROM master_merchant
      LEFT JOIN master_hub_station ON master_merchant.mm_hub_id = msh_hub_id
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
    res.json(JsonErrorResponse)
  }
});


router.put("/edit", (req, res) => {
  try {
    const {
      merchant_id,
      hub_id,
    } = req.body;
    let data = [];
    let columns = [];
    let arguments = [];

    if (hub_id) {
      data.push(hub_id);
      columns.push("hub_id");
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
      "select * from master_merchant where mm_merchant_id = ? and mm_hub_id = ?",
      [merchant_id, hub_id]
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