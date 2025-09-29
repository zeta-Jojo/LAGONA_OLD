const mysql = require("./repository/lagonaDb");
//const moment = require('moment');
var express = require("express");
const { HubStationValidator } = require("./controller/middleware");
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
const { log } = require("winston");
var router = express.Router();
//const currentDate = moment();

/* GET home page. */
router.get("/", function (req, res, next) {
    HubStationValidator(req, res, "HubMerchPrioRiderLayout");
});


module.exports = router;


router.get("/loadPrio", (req, res) => {
  try {
    let hub_id = req.session.hub_id;
    let sql = `    SELECT 
      mm_merchant_id,
      mm_merchant_code,
      mm_business_name,
      mr_rider_code as mm_rider_code,
      CONCAT(mr_first_name,' ',mr_last_name) as mm_full_name
      FROM master_merchant
      LEFT JOIN master_rider ON master_merchant.mm_prio_rider = mr_rider_id
      WHERE mm_hub_id = '${hub_id}'`;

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


router.post("/getRider", (req, res) => {
  try {
    const { merchant_id } = req.body;
    let sql = `SELECT 
      mr_rider_selfie as mm_rider_selfie,
      mm_business_name,
      mr_rider_code as mm_rider_code,
      mm_prio_rider,
      CONCAT(mr_first_name,' ',mr_last_name) as mm_full_name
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
    res.json(JsonErrorResponse)
  }
});



router.get("/selectRider", (req, res) => {
  try {
    let hub_id = req.session.hub_id;
    let sql = `SELECT 
      mr_rider_id,
      mr_rider_code,
      CONCAT(mr_first_name,' ',mr_last_name) as mr_full_name
      FROM master_rider
      WHERE mr_hub_id = '${hub_id}'`;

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
      merchant_id,
    } = req.body;
    let data = [];
    let columns = [];
    let arguments = [];

    if (rider_id) {
      data.push(rider_id);
      columns.push("prio_rider");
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
      "select * from master_merchant where mm_merchant_id = ? and mm_prio_rider = ?",
      [merchant_id, rider_id]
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
