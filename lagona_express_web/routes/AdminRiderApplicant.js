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
  AdminValidator(req, res, "AdminRiderApplicantLayout");
});

module.exports = router;


router.get("/load", (req, res) => {
  try {
    let sql = `SELECT 
    rr_rider_id,
    CONCAT(rr_first_name,' ',rr_last_name) AS rr_fullname,
    rr_address,
    rr_email,
    rr_mobile_number
    FROM rider_registration`;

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
    res.json(JsonErrorResponse(error))
  }
});


router.get('/registrationStatus', (req, res) => {
  try {
    let sql = `SELECT
    rs_rider 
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
    const selectSql = `SELECT rs_rider FROM registration_settings WHERE rs_id = 1`;
    Select(selectSql, (err, result) => {
      if (err) {
        console.error("Select error:", err);
        return res.status(500).json(JsonErrorResponse(err));
      }

      if (!result || result.length === 0) {
        return res.status(404).json(JsonErrorResponse(new Error("Record not found")));
      }

      const currentStatus = result[0].rs_rider;
      const newStatus = currentStatus === 1 ? 0 : 1;

      const columns = ["rider", "updatedAt"];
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

