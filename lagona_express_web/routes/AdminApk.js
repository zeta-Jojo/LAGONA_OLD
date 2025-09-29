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
    UpdateStatementNoPreffix,
} = require("./repository/customhelper");
const { generateCode, refineCurrencyInput } = require("./repository/helper");
const { DataModeling } = require("./model/lagonaDb");
const { EncrypterString, DecrypterString } = require("./repository/crytography");
const { up } = require("../migrations/20250706094828-create-apks-table");
var router = express.Router();
//const currentDate = moment();

/* GET home page. */
router.get("/", function (req, res, next) {
    AdminValidator(req, res, "AdminApkLayout");
});

module.exports = router;

router.get("/load", async (req, res) => {
    try {
        let sql = `SELECT 
        *,
        DATE_FORMAT(update_date, '%Y-%m-%d %H:%i:%s') as apk_format_update_date 
        FROM apks`;

        Select(sql, (err, result) => {
            if (err) {
                console.error(err);
                res.json(JsonErrorResponse(err));
            }
            res.json(JsonDataResponse(result));
        });
    } catch (error) {
        console.log(error);
        res.json(JsonErrorResponse(error))
    }
});

router.post("/getapk", async (req, res) => {
    try {
        let apk_id = req.body.apk_id;
        let sql = `SELECT 
        *,
        DATE_FORMAT(update_date, '%Y-%m-%d %H:%i:%s') as apk_format_update_date 
        FROM apks
        WHERE apk_id = '${apk_id}'`;

        Select(sql, (err, result) => {
            if (err) {
                console.error(err);
                res.json(JsonErrorResponse(err));
            }
            res.json(JsonDataResponse(result));
        });
    } catch (error) {
        console.log(error);
        res.json(JsonErrorResponse(error));
    }
});

router.put("/edit", (req, res) => {
    try {
        const {
            apk_name,
            apk_type,
            apk_link,
            apk_id,
        } = req.body;

        let update_date = GetCurrentDatetime();

        let data = [];
        let columns = [];
        let arguments = [];


        if (apk_name) {
            data.push(apk_name);
            columns.push("apk_name");
        }

        if (apk_type) {
            data.push(apk_type);
            columns.push("apk_type");
        }

        if (apk_link) {
            data.push(apk_link);
            columns.push("apk_link");
        }

        if (update_date) {
            data.push(update_date);
            columns.push("update_date");
        }

        if (apk_id) {
            data.push(apk_id);
            arguments.push("apk_id");
        }

        let updateStatement = UpdateStatementNoPreffix(
            "apks",
            columns,
            arguments
        );
        // let checkStatement = SelectStatement(
        //     "select * from apks where apk_name = ? and apk_type = ?",
        //     [apk_name, apk_type]
        // );

        // Check(checkStatement)
        //     .then((result) => {
        //         if (result != 0) {
        //             return res.json(JsonWarningResponse(MessageStatus.EXIST));
        //         } else {
        Update(updateStatement, data, (err, result) => {
            if (err) console.error("Error: ", err);
            res.json(JsonSuccess());
        });
        //         }
        //     })
        //     .catch((error) => {
        //         console.log(error);
        //         res.json(JsonErrorResponse(error));
        //     });
    } catch (error) {
        console.log(error);
        res.json(JsonErrorResponse(error));
    }
});

router.get("/dbstatus", (req, res) => {
    try {
        let sql = `SELECT tst_status FROM toggle_settings 
        WHERE tst_id = 1`;

        Select(sql, (err, result) => {
            if (err) {
                console.error(err);
                res.json(JsonErrorResponse(err));
            }
            res.json(JsonDataResponse(result));
        });
    } catch (error) {
        console.log(error);
        res.json(JsonErrorResponse(error));
    }
});

router.put("/editstatus", (req, res) => {
    try {
        const {
            status,
        } = req.body;

        let id = 1;

        let update_date = GetCurrentDatetime();

        let data = [];
        let columns = [];
        let arguments = [];

        if (update_date) {
            data.push(update_date);
            columns.push("update");
        }

        if (status) {
            data.push(status);
            columns.push("status");
        }

        if (id) {
            data.push(id);
            arguments.push("id");
        }

        let updateStatement = UpdateStatement(
            "toggle_settings",
            "tst",
            columns,
            arguments
        );

        Update(updateStatement, data, (err, result) => {
            if (err) console.error("Error: ", err);
            res.json(JsonSuccess());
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
