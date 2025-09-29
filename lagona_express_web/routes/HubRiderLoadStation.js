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
    HubStationValidator(req, res, "HubRiderLoadStationLayout");
});

module.exports = router;


router.get("/loadRider", (req, res) => {
  try {
    let hub_id = req.session.hub_id;
    let sql = `SELECT
    mr_rider_id,
    CONCAT(mr_first_name,' ',mr_last_name) as mr_full_name,
    mr_rider_code,
    mls_load_code as mr_load_code,
    mls_load_name as mr_load_name
    FROM master_rider
    LEFT JOIN master_load_station ON master_rider.mr_load_id = mls_station_id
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


router.post("/getRider", (req, res) => {
  try {
    const { rider_id } = req.body;
    let sql = ` SELECT 
      mr_rider_selfie,
      mls_load_name as mr_load_name,
      mls_load_code as mr_load_code,
      mr_rider_code,
      mr_load_id,
      CONCAT(mr_first_name,' ',mr_last_name) as mr_full_name
      FROM master_rider
      LEFT JOIN master_load_station ON master_rider.mr_load_id = mls_station_id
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



router.get("/selectRider", (req, res) => {
  try {
    let hub_id = req.session.hub_id;
    let sql = `SELECT 
      mls_station_id,
      mls_load_code,
      mls_load_name
      FROM master_load_station
      WHERE mls_hub_id = '${hub_id}'`;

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
    res.json(JsonErrorResponse)
  }
});



router.put("/edit", (req, res) => {
  try {
    const {
      rider_id,
      load_station,
    } = req.body;
    let data = [];
    let columns = [];
    let arguments = [];

    if (load_station) {
      data.push(load_station);
      columns.push("load_id");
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
      "select * from master_rider where mr_rider_id = ? and mr_load_id = ?",
      [load_station, rider_id]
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
