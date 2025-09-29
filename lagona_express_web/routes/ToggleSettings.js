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

router.get("/apk", async (req, res) => {
  try {
    let statusSql = `SELECT tst_status FROM toggle_settings WHERE tst_id = 1`;

    Select(statusSql, (err, statusResult) => {
      if (err) {
        console.error("Status Error:", err);
        return res.json(JsonErrorResponse(err));
      }

      if (!statusResult || statusResult.length === 0) {
        return res.json(JsonErrorResponse("No toggle status found."));
      }

      const dbStatus = statusResult[0].tst_status === 1 ? "production" : "staging";

      const apkSql = `
        SELECT apk_id, apk_name, apk_type, apk_link, update_date, createdAt
        FROM apks
        WHERE apk_type = '${dbStatus}'
        ORDER BY update_date DESC
      `;

      Select(apkSql,  (err, apkResult) => {
        if (err) {
          console.error("APK Query Error:", err);
          return res.json(JsonErrorResponse(err));
        }

        res.json(JsonDataResponse(apkResult));
      });
    });
  } catch (error) {
    console.error("Catch Error:", error);
    res.json(JsonErrorResponse(error));
  }
});
