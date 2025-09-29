const mysql = require("./repository/lagonaDb");
//const moment = require('moment');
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
var router = express.Router();
//const currentDate = moment();

/* GET home page. */
router.get("/", function (req, res, next) {
  res.render("HubLoginLayout", { title: "Express" });
});

module.exports = router;


router.post("/login", (req, res) => {
  try {
    const { username, password } = req.body;
    let role_type = "Hub Station";

    Encrypter(password, (err, encrypted) => {
      if (err) return console.error("Error: ", err);

      let sql = `SELECT
      msh_hub_id AS hub_id,
      msh_hub_name AS hub_name,
      msh_status AS status,
      msh_hub_code AS code
      FROM master_hub_station
      WHERE msh_username = '${username}'
      AND msh_password = '${encrypted}'`;

        console.log(sql);
        

      mysql.mysqlQueryPromise(sql)
        .then((result) => {
          if (result.length === 0) {
            return res.json({ msg: "incorrect" }); 
          }

          const user = result[0]; 

          if (user.status !== "Active") {
            return res.json({ msg: "inactive" });
          }
          result.forEach((row) => {
            row.role_type = role_type;
          });

          let data = HubStationLogin(result);
          data.forEach((user) => {
            req.session.jwt = EncrypterString(
              jwt.sign(
                JSON.stringify({
                  hub_id: user.hub_id,
                  hub_name: user.hub_name,
                }),
                process.env._SECRET_KEY
              ),
              {}
            );
            req.session.hub_id = user.hub_id;
            req.session.hub_name = user.hub_name;
            req.session.role_type = user.role_type;
            req.session.status = user.status;
            req.session.code = user.code;
          });

          console.log(data, 'data');
          

          return res.json({ msg: "success", data: data });
        })
        .catch((error) => {
          console.log(error);
          return res.json({ msg: "error", data: error });
        });
    });
  } catch (error) {
    res.json({ msg: error });
  }
});



router.post("/logout", (req, res) => {
    req.session.destroy((err) => {
      if (err)
        res.json({
          msg: err,
        });
      res.json({
        msg: "success",
      });
    });
  });
  
  