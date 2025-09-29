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
  GetCurrentDatetimeAdd1Hour,
  GetCurrentDatetime,
} = require("./repository/customhelper");
const { DataModeling } = require("./model/lagonaDb");
const { HubStationLogin, generateCode } = require("./repository/helper");
const { EncrypterString, Encrypter } = require("./repository/crytography");
const sendMail = require("./utility/mailer");
var router = express.Router();
module.exports = router;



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

router.get("/loadHub", (req, res) => {
  try {
    let sql = ` 
      SELECT
          msh_hub_id,
          msh_hub_name,
          msh_hub_code,
          msh_qr_code,
          msh_hub_address
          FROM master_hub_station`;

    Select(sql, (err, result) => {
      if (err) {
        console.error(err);
        res.json(JsonErrorResponse(err));
      }
      if (result != 0) {
        let data = DataModeling(result, "msh_");
        res.json(JsonDataResponse(data));
      } else {
        res.json(JsonDataResponse(result));
      }
    });
  } catch (error) {
    console.log(error);
    res.json(JsonErrorResponse(error));
  }
});

router.get("/loadStation", (req, res) => {
  try {
    let sql = ` 
      SELECT
          mls_station_id,
          mls_load_name,
          mls_load_code
          FROM master_load_station`;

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
    res.json(JsonErrorResponse(error));
  }
});

// router.post("/riderSignUp", async (req, res) => {
//   try {
//     const {
//       first_name,
//       load_id,
//       middle_name,
//       last_name,
//       address,
//       mobile,
//       email,
//       username,
//       password,
//       selfie,
//       driver_license,
//       original_certificate,
//       certificate_of_registration,
//       vehicle_image,
//       vehicle_type,
//       gender,
//       license_code,
//     } = req.body;

//     const getHubQuery = SelectStatement(
//       "SELECT mls_hub_id FROM master_load_station WHERE mls_station_id = ?",
//       [load_id]
//     );

//     Select(getHubQuery, (err, hubResult) => {
//       if (err) {
//         console.error("Error fetching hub_id:", err);
//         return res.json(JsonErrorResponse(err));
//       }

//       if (!hubResult || hubResult.length === 0) {
//         return res.json(JsonWarningResponse("Load Station not found.", "Invalid Load ID"));
//       }

//       const hub_id = hubResult[0].mls_hub_id;

//       const rider_code = generateCode(10);
//       const create_date = GetCurrentDatetime();
//       const status = "Inactive";
//       const budget = 0;
//       const rider_account_status = "Inactive";
//       const encrypted = EncrypterString(password);
//       const otp = generateCode(5);
//       const rider_otp_valid = GetCurrentDatetimeAdd1Hour(otp);

//       const sql = InsertStatement("rider_registration", "rr", [
//         "rider_code",
//         "hub_id",
//         "load_id",
//         "first_name",
//         "middle_name",
//         "last_name",
//         "address",
//         "mobile_number",
//         "email",
//         "rider_otp",
//         "rider_otp_valid",
//         "rider_status",
//         "user_name",
//         "password",
//         "rider_selfie",
//         "driver_license",
//         "OR",
//         "CR",
//         "vehicle_image",
//         "vehicle_type",
//         "rider_account_status",
//         "rider_registration_date",
//         "budget",
//         "gender",
//         "license_code",
//       ]);

//       const data = [[
//         rider_code,
//         hub_id,
//         load_id,
//         first_name,
//         middle_name,
//         last_name,
//         address,
//         mobile,
//         email,
//         otp,
//         rider_otp_valid,
//         status,
//         username,
//         encrypted,
//         selfie,
//         driver_license,
//         original_certificate,
//         certificate_of_registration,
//         vehicle_image,
//         vehicle_type,
//         rider_account_status,
//         create_date,
//         budget,
//         gender,
//         license_code,
//       ]];

//       const checkEmail = SelectStatement(
//         "SELECT * FROM master_rider WHERE mr_email = ?",
//         [email]
//       );

//       const checkEmail2 = SelectStatement(
//         "SELECT * FROM rider_registration WHERE rr_email = ?",
//         [email]
//       );

//       const checkStatement = SelectStatement(
//         "SELECT * FROM master_rider WHERE mr_first_name = ? AND mr_last_name = ? AND mr_mobile_number = ?",
//         [first_name, last_name, mobile]
//       );

//       Check(checkEmail)
//         .then((result1) => {
//           if (result1.length > 0) {
//             return Promise.reject(
//               JsonWarningResponse(MessageStatus.EXIST, MessageStatus.EXISTEMAIL)
//             );
//           }
//           return Check(checkEmail2);
//         })
//         .then((result2) => {
//           if (result2.length > 0) {
//             return Promise.reject(
//               JsonWarningResponse(MessageStatus.EXIST, MessageStatus.EXISTEMAIL)
//             );
//           }
//           return Check(checkStatement);
//         })
//         .then((result3) => {
//           if (result3.length > 0) {
//             return Promise.reject(
//               JsonWarningResponse(MessageStatus.EXIST, MessageStatus.EXISTRIDER)
//             );
//           }

//           InsertTable(sql, data, async (err, result) => {
//             if (err) {
//               console.log(err);
//               return res.json(JsonErrorResponse(err));
//             }

//             try {
//               await sendMail(
//                 email,
//                 "Congratulations! You are one step closer to becoming a rider",
//                 `Your OTP code is: ${otp} — this will expire in 1 hour`
//               );
//               console.log("OTP sent to email: " + email);
//             } catch (error) {
//               console.error("Error sending OTP email:", error);
//             }

//             res.json(JsonDataResponse("Email sent successfully to: " + email));
//           });
//         })
//         .catch((error) => {
//           console.log(error);
//           return res.json(error);
//         });

//     });
//   } catch (error) {
//     console.log(error);
//     res.json(JsonErrorResponse(error));
//   }
// });

router.post("/riderSignUp", async (req, res) => {
  try {
    const {
      first_name,
      load_id,
      middle_name,
      last_name,
      address,
      mobile,
      email,
      username,
      password,
      selfie,
      driver_license,
      original_certificate,
      certificate_of_registration,
      vehicle_image,
      vehicle_type,
      gender,
      license_code,
    } = req.body;

    // 🔍 Utility to clean Base64 input (remove data:image/...;base64,)
    const stripBase64Prefix = (dataUrl) => {
      if (!dataUrl) return null;
      const parts = dataUrl.split(',');
      return parts.length > 1 ? parts[1] : dataUrl;
    };

    // 🧼 Clean base64 strings before saving
    const cleanSelfie = stripBase64Prefix(selfie);
    const cleanDL = stripBase64Prefix(driver_license);
    const cleanOR = stripBase64Prefix(original_certificate);
    const cleanCR = stripBase64Prefix(certificate_of_registration);
    const cleanVehicleImage = stripBase64Prefix(vehicle_image);

    const getHubQuery = SelectStatement(
      "SELECT mls_hub_id FROM master_load_station WHERE mls_station_id = ?",
      [load_id]
    );

    Select(getHubQuery, (err, hubResult) => {
      if (err) {
        console.error("Error fetching hub_id:", err);
        return res.json(JsonErrorResponse(err));
      }

      if (!hubResult || hubResult.length === 0) {
        return res.json(JsonWarningResponse("Load Station not found.", "Invalid Load ID"));
      }

      const hub_id = hubResult[0].mls_hub_id;
      const rider_code = generateCode(10);
      const create_date = GetCurrentDatetime();
      const status = "Inactive";
      const budget = 0;
      const rider_account_status = "Inactive";
      const encrypted = EncrypterString(password);
      const otp = generateCode(5);
      const rider_otp_valid = GetCurrentDatetimeAdd1Hour(otp);

      const sql = InsertStatement("rider_registration", "rr", [
        "rider_code",
        "hub_id",
        "load_id",
        "first_name",
        "middle_name",
        "last_name",
        "address",
        "mobile_number",
        "email",
        "rider_otp",
        "rider_otp_valid",
        "rider_status",
        "user_name",
        "password",
        "rider_selfie",
        "driver_license",
        "OR",
        "CR",
        "vehicle_image",
        "vehicle_type",
        "rider_account_status",
        "rider_registration_date",
        "budget",
        "gender",
        "license_code",
      ]);

      const data = [[
        rider_code,
        hub_id,
        load_id,
        first_name,
        middle_name,
        last_name,
        address,
        mobile,
        email,
        otp,
        rider_otp_valid,
        status,
        username,
        encrypted,
        cleanSelfie,
        cleanDL,
        cleanOR,
        cleanCR,
        cleanVehicleImage,
        vehicle_type,
        rider_account_status,
        create_date,
        budget,
        gender,
        license_code,
      ]];

      const checkEmail = SelectStatement(
        "SELECT * FROM master_rider WHERE mr_email = ?",
        [email]
      );

      const checkEmail2 = SelectStatement(
        "SELECT * FROM rider_registration WHERE rr_email = ?",
        [email]
      );

      const checkStatement = SelectStatement(
        "SELECT * FROM master_rider WHERE mr_first_name = ? AND mr_last_name = ? AND mr_mobile_number = ?",
        [first_name, last_name, mobile]
      );

      Check(checkEmail)
        .then((result1) => {
          if (result1.length > 0) {
            return Promise.reject(
              JsonWarningResponse(MessageStatus.EXIST, MessageStatus.EXISTEMAIL)
            );
          }
          return Check(checkEmail2);
        })
        .then((result2) => {
          if (result2.length > 0) {
            return Promise.reject(
              JsonWarningResponse(MessageStatus.EXIST, MessageStatus.EXISTEMAIL)
            );
          }
          return Check(checkStatement);
        })
        .then((result3) => {
          if (result3.length > 0) {
            return Promise.reject(
              JsonWarningResponse(MessageStatus.EXIST, MessageStatus.EXISTRIDER)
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
                "Congratulations! You are one step closer to becoming a rider",
                `Your OTP code is: ${otp} — this will expire in 1 hour`
              );
              console.log("OTP sent to email: " + email);
            } catch (error) {
              console.error("Error sending OTP email:", error);
            }

            res.json(JsonDataResponse("Email sent successfully to: " + email));
          });
        })
        .catch((error) => {
          console.log(error);
          return res.json(error);
        });
    });
  } catch (error) {
    console.log(error);
    res.json(JsonErrorResponse(error));
  }
});


router.post("/verifyOtpRider", async (req, res) => {
  try {
    const { email, otp } = req.body;
    const status = "Complete Registration";

    const sql = `
      SELECT 
        DATE_FORMAT(rr_rider_otp_valid, '%Y-%m-%d %H:%i:%s') AS rr_rider_otp_valid
      FROM rider_registration
      WHERE rr_email = '${email}'
      AND rr_rider_otp = '${otp}'
    `;

    Select(sql, (err, result) => {
      if (err) {
        console.error("Database error:", err);
        return res.json(JsonErrorResponse(err));
      }

      if (result.length === 0) {
        return res.json(JsonWarningResponse("Invalid OTP or email"));
      }

      const otpValidTime = new Date(result[0].rr_rider_otp_valid);
      const currentTime = new Date();

      if (currentTime > otpValidTime) {
        return res.json(
          JsonWarningResponse("OTP has expired. Please request a new one.")
        );
      }

      const updateStatement = UpdateStatement(
        "rider_registration",
        "rr",
        ["rider_account_status"],
        ["email"]
      );

      const data = [status, email];

      Update(updateStatement, data, (err, updateResult) => {
        if (err) {
          console.error("Error updating rider status: ", err);
          return res.json(JsonErrorResponse(err));
        }

        return res.json(
          JsonDataResponse(
            "Your account has completed the registration. Proceed to your hub for the budget."
          )
        );
      });
    });
  } catch (error) {
    console.error("Unexpected error:", error);
    res.json(JsonErrorResponse(error));
  }
});

router.put("/requestOtpRider", (req, res) => {
  try {
    const { email } = req.body;
    let otp = generateCode(5);
    let rider_otp_valid = GetCurrentDatetimeAdd1Hour();

    let data = [];
    let columns = [];
    let arguments = [];

    if (otp) {
      data.push(otp);
      columns.push("rider_otp");
    }

    if (rider_otp_valid) {
      data.push(rider_otp_valid);
      columns.push("rider_otp_valid");
    }

    if (email) {
      data.push(email);
      arguments.push("email");
    }

    let updateStatement = UpdateStatement(
      "rider_registration",
      "rr",
      columns,
      arguments
    );
    let checkStatement = SelectStatement(
      "select * from rider_registration where rr_email = ?",
      [email]
    );

    Check(checkStatement)
      .then((result) => {
        if ((result = 0)) {
          return res.json(JsonWarningResponse(MessageStatus.NOTEXISTEMAIL));
        } else {
          Update(updateStatement, data, async (err, result) => {
            if (err) console.error("Error: ", err);
            try {
              await sendMail(
                email,
                "Your New OTP Request",
                `Your OTP code is: ${otp} this will expire in 1 hour`
              );
              console.log("OTP sent to email: " + email);
            } catch (error) {
              console.error("Error sending OTP email:", error);
            }
            res.json(JsonDataResponse("New OTP has been sent to: " + email));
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