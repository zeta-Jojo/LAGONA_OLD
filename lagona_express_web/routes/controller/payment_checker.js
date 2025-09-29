const { Select, Update } = require("../repository/dbconnect");
const { JsonErrorResponse, JsonDataResponse, JsonSuccess } = require("../repository/response");
const { GetCurrentDatetime, UpdateStatement } = require("../repository/customhelper");

exports.checkPayment = (req, res) => {
  try {
    const sql = `SELECT pb_payment_id, pb_order_id 
    FROM payment_buffer
    WHERE pb_status = 'Payment Waiting'
    AND TIMESTAMPDIFF(MINUTE, pb_order_placed, NOW()) >= 10`;

    Select(sql, async (err, result) => {
      if (err) {
        console.error(err);
        return res.json(JsonErrorResponse(err));
      }

      if (result.length === 0) {
        return res.json(JsonDataResponse([]));
      }

      const action_date = GetCurrentDatetime();
      const status = 'Payment Expired';

      for (const row of result) {
        const order_id = row.pb_payment_id;
        const data = [status, action_date, order_id];
        const columns = ["status", "order_paid"];
        const arguments = ["payment_id"];

        const updateStatement = UpdateStatement("payment_buffer", "pb", columns, arguments);

        await new Promise((resolve, reject) => {
          Update(updateStatement, data, (err) => {
            if (err) {
              console.error("Error updating row:", err);
              reject(err);
            } else {
              resolve();
            }
          });
        });
      }

      res.json(JsonSuccess());
    });
  } catch (error) {
    console.log("Catch Error:", error);
    res.json(JsonErrorResponse(error));
  }
};
