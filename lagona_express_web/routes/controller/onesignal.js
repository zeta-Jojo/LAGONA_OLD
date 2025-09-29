// require("dotenv").config();
// const https = require("https");

// const ONE_SIGNAL_APP_ID = process.env._APP_ID;
// const ONE_SIGNAL_API_KEY = process.env._API_KEY;

// /**
//  * Send a notification using OneSignal.
//  * @param {Object} options - Custom notification options.
//  * @param {Function} callback - Callback function to handle the response.
//  */
// function sendNotification(options, callback) {
//     const requestData = JSON.stringify({
//         app_id: ONE_SIGNAL_APP_ID,
//         ...options, 
//     });

//     const requestOptions = {
//         hostname: "onesignal.com",
//         path: "/api/v1/notifications",
//         method: "POST",
//         headers: {
//             "Content-Type": "application/json",
//             "Authorization": `Basic ${ONE_SIGNAL_API_KEY}`,
//         },
//     };

//     const req = https.request(requestOptions, (res) => {
//         let data = "";

//         res.on("data", (chunk) => {
//             data += chunk;
//         });

//         res.on("end", () => {
//             try {
//                 const responseData = JSON.parse(data);
//                 console.log("Notification Response:", responseData);
//                 callback(null, responseData);
//             } catch (error) {
//                 console.error("JSON Parse Error:", error.message);
//                 callback(error, null);
//             }
//         });
//     });

//     req.on("error", (error) => {
//         console.error("OneSignal Request Error:", error.message);
//         callback(error, null);
//     });

//     req.write(requestData);
//     req.end();
// }

// /**
//  * Send a general notification to all users.
//  */
// exports.SendNotification = (req, res) => {
//     let message = {
//         contents: { en: "Hello World!" },
//         included_segments: ["All"],
//         data: { PushTitle: "Lagona Express" },
//     };

//     sendNotification(message, (err, result) => {
//         if (err) {
//             return res.status(500).send({ message: "Notification Error", error: err.message });
//         }
//         res.status(200).send({ message: "Success", data: result });
//     });
// };

// /**
//  * Send a notification to a specific rider.
//  */
// exports.SendNotificationToDevice = (req, res) => {
//     let { rider_id, message_text } = req.body;

//     console.log("Received rider_id:", rider_id, "Type:", typeof rider_id);

//     if (!rider_id || (typeof rider_id !== "string" && typeof rider_id !== "number")) {
//         return res.status(400).send({ message: "Invalid Rider ID" });
//     }

//     let riderIdString = String(rider_id).trim(); 

//     let message = {
//         contents: { en: message_text || "Hello Rider!" },
//         include_external_user_ids: [riderIdString],  
//         data: { PushTitle: "Lagona Express Rider" },
//     };

//     console.log("Sending notification to:", riderIdString);

//     sendNotification(message, (err, result) => {
//         if (err) {
//             console.error("Notification sending error:", err);
//             return res.status(500).send({ message: "Notification Error", error: err.message });
//         }
//         res.status(200).send({ message: "Success", data: result });
//     });
// };

// module.exports = { sendNotification };


require("dotenv").config();
const https = require("https");

const ONE_SIGNAL_APP_ID = process.env._APP_ID;
const ONE_SIGNAL_API_KEY = process.env._API_KEY;

/**
 * Send a notification using OneSignal.
 * @param {Object} options - Custom notification options.
 * @param {Function} callback - Callback function to handle the response.
 */
function sendNotification(options, callback) {
    const requestData = JSON.stringify({
        app_id: ONE_SIGNAL_APP_ID,
        ...options, 
    });

    const requestOptions = {
        hostname: "onesignal.com",
        path: "/api/v1/notifications",
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            "Authorization": `Basic ${ONE_SIGNAL_API_KEY}`,
        },
    };

    const req = https.request(requestOptions, (res) => {
        let data = "";

        res.on("data", (chunk) => {
            data += chunk;
        });

        res.on("end", () => {
            try {
                const responseData = JSON.parse(data);
                console.log("Notification Response:", responseData);
                callback(null, responseData);
            } catch (error) {
                console.error("JSON Parse Error:", error.message);
                callback(error, null);
            }
        });
    });

    req.on("error", (error) => {
        console.error("OneSignal Request Error:", error.message);
        callback(error, null);
    });

    req.write(requestData);
    req.end();
}

/**
 * Send a general notification to all users.
 */
exports.SendNotification = (req, res) => {
    let message = {
        contents: { en: "Hello World!" },
        included_segments: ["All"],
        data: { PushTitle: "Lagona Express" },
    };

    sendNotification(message, (err, result) => {
        if (err) {
            return res.status(500).send({ message: "Notification Error", error: err.message });
        }
        res.status(200).send({ message: "Success", data: result });
    });
};

/**
 * Send a notification to a specific user (merchant, rider, customer).
 */
exports.SendNotificationToDevice = (req, res) => {
    let { user_id, message_text, type } = req.body;

    console.log("Received user_id:", user_id, "Type:", type);

    if (!user_id || !type || (typeof user_id !== "string" && typeof user_id !== "number")) {
        return res.status(400).send({ message: "Invalid User ID or Type" });
    }

    let userIdString = String(user_id).trim();

    let pushTitle = "Lagona Express";
    switch (type) {
        case "merchant":
            pushTitle = "Lagona Express Merchant";
            break;
        case "rider":
            pushTitle = "Lagona Express Rider";
            break;
        case "customer":
            pushTitle = "Lagona Express Customer";
            break;
        default:
            return res.status(400).send({ message: "Invalid Notification Type" });
    }

    let message = {
        contents: { en: message_text || `Hello ${type.charAt(0).toUpperCase() + type.slice(1)}!` },
        include_external_user_ids: [userIdString],
        data: {
            PushTitle: pushTitle,
            icon: "/img/order.jpg",
            sound: "new_order.wav"
        },
        headings: { en: pushTitle }
    };
    

    console.log(`Sending ${type} notification to:`, userIdString);

    sendNotification(message, (err, result) => {
        if (err) {
            console.error("Notification sending error:", err);
            return res.status(500).send({ message: "Notification Error", error: err.message });
        }
        res.status(200).send({ message: "Success", data: result });
    });
};

module.exports = { sendNotification };

