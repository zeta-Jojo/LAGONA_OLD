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
  AdminValidator(req, res, "AdminRiderHubLayout");
});

module.exports = router;


router.get("/loadRiderHub", (req, res) => {
  try {
    let sql = `SELECT
    mr_rider_id,
    mr_rider_code,
    mr_rider_account_status,
    CONCAT(mr_first_name,' ',mr_last_name) as mr_fullname,
    msh_hub_name as mr_hub_name
    FROM master_rider
    LEFT JOIN master_hub_station ON master_rider.mr_hub_id = msh_hub_id`;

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
    res.json(JsonErrorResponse)
  }
});


router.post("/getRider", (req, res) => {
  try {
    const { rider_id } = req.body;
    let sql = `SELECT 
      mr_rider_id,
      mr_rider_selfie,
      mr_rider_code,
      msh_hub_name as mr_hub_name,
      msh_hub_id as mr_hub_id,
      msh_hub_code as mr_hub_code,
      CONCAT(mr_first_name,' ',mr_last_name) as mr_full_name
      FROM master_rider
      LEFT JOIN master_hub_station ON master_rider.mr_hub_id = msh_hub_id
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
    res.json(JsonErrorResponse)
  }
});


router.put("/edit", (req, res) => {
  try {
    const {
      rider_id,
      hub_id,
    } = req.body;
    let data = [];
    let columns = [];
    let arguments = [];

    if (hub_id) {
      data.push(hub_id);
      columns.push("hub_id");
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
    let checkStatement = SelectStatement(
      "select * from master_rider where mr_rider_id = ? and mr_hub_id = ?",
      [rider_id, hub_id]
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

