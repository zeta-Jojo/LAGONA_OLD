var createError = require("http-errors");
var express = require("express");
var path = require("path");
var cookieParser = require("cookie-parser");
var morgan = require("morgan");
const { SetMongo } = require("./routes/controller/mongoose");
const cors = require("cors");
const swaggerDocsPabili = require("./document/pabili.swagger");
const swaggerDocsPadala = require("./document/padala.swagger");
const swaggerUi = require("swagger-ui-express");
const basicAuth = require("basic-auth");
const { DecrypterString } = require("./routes/repository/crytography");
require("dotenv").config();
const cron = require("node-cron");
const verifyJWT = require("./middleware/authenticator");
const { checkPayment } = require("./routes/controller/payment_checker");

const { logger, eventlogger } = require("./routes/utility/logger");

const app = express();

// ✅ Apply request body limits early
app.use(morgan("dev"));
app.use(express.json({ limit: "50mb" }));
app.use(express.urlencoded({ limit: "50mb", extended: true, parameterLimit: 500000 }));
app.use(cookieParser());
app.use(cors());
app.use(express.static(path.join(__dirname, "assets")));

// Set Mongo connection
SetMongo(app);

// Set view engine
app.set("views", path.join(__dirname, "views/layout"));
app.set("view engine", "ejs");

// Cron job
cron.schedule('* * * * *', () => {
  console.log("Running payment check cron job...");
  checkPayment({}, {
    json: (response) => {
      console.log("Cron Response:", response);
    }
  });
});

// Swagger basic auth
function swaggerAuth(req, res, next) {
  let decryptpassword = DecrypterString(`${process.env._SWAGGER_PASS}`);
  const user = basicAuth(req);
  const username = `${process.env._SWAGGER_USER}`;
  const password = decryptpassword;

  if (!user || user.name !== username || user.pass !== password) {
    res.set("WWW-Authenticate", 'Basic realm="Swagger API Docs"');
    return res.status(401).send("Authentication required.");
  }
  next();
}

// Swagger Docs
app.use("/api-pabili", swaggerAuth, swaggerUi.serveFiles(swaggerDocsPabili, {}), swaggerUi.setup(swaggerDocsPabili));
app.use("/api-padala", swaggerAuth, swaggerUi.serveFiles(swaggerDocsPadala, {}), swaggerUi.setup(swaggerDocsPadala));

// Event logger
app.use((req, res, next) => {
  eventlogger(req, res, next);
});

//#region ROUTES IMPORT
var AdminIndexRouter = require("./routes/AdminIndex");
var AdminLoginRouter = require("./routes/AdminLogin");
var AdminHubsRouter = require("./routes/AdminHubs");
var AdminLoadingStationRouter = require("./routes/AdminLoadingStation");
var AdminRidersRouter = require("./routes/AdminRiders");
var AdminMerchantsRouter = require("./routes/AdminMerchants");
var AdminShareholdersRouter = require("./routes/AdminShareholders");
var MerchantLoginRouter = require("./routes/MerchantLogin");
var MerchantIndexRouter = require("./routes/MerchantIndex");
var MerchantProductsRouter = require("./routes/MerchantProducts");
var MerchantCategoryRouter = require("./routes/MerchantCategory");
var MerchantSizeRouter = require("./routes/MerchantSize");
var MerchantComboRouter = require("./routes/MerchantCombo");
var MerchantSoloRouter = require("./routes/MerchantSolo");
var MerchantItemRouter = require("./routes/MerchantItem");
var MerchantExtraRouter = require("./routes/MerchantExtra");
var CustomerAppApiRouter = require("./routes/CustomerAppApi");
var MerchantInventoryRouter = require("./routes/MerchantInventory");
var MerchantOrdersRouter = require("./routes/MerchantOrders");
var RiderAppApiRouter = require("./routes/RiderAppApi");
var MerchantAppApiRouter = require("./routes/MerchantAppApi");
var MerchantToApprovedRouter = require("./routes/MerchantToApproved");
var LoadLoginRouter = require("./routes/LoadLogin");
var LoadIndexRouter = require("./routes/LoadIndex");
var LoadTopUpRouter = require("./routes/LoadTopUp");
var LoadRidersRouter = require("./routes/LoadRiders");
var MerchantToOutRouter = require("./routes/MerchantToOut");
var MerchantCmpltOrdersRouter = require("./routes/MerchantCmpltOrders");
var MerchantProfileRouter = require("./routes/MerchantProfile");
var HubLoginRouter = require("./routes/HubLogin");
var HubIndexRouter = require("./routes/HubIndex");
var HubMerchPrioRiderRouter = require("./routes/HubMerchPrioRider");
var AdminRiderHubRouter = require("./routes/AdminRiderHub");
var AdminMerchantHubRouter = require("./routes/AdminMerchantHub");
var HubLoadStationRouter = require("./routes/HubLoadStation");
var HubRiderLoadStationRouter = require("./routes/HubRiderLoadStation");
var AdminRiderApplicantRouter = require("./routes/AdminRiderApplicant");
var AdminMerchantApplicantRouter = require("./routes/AdminMerchantApplicant");
var RegRiderRouter = require("./routes/RegRider");
var RegMerchantRouter = require("./routes/RegMerchant");
var AdminApkRouter = require("./routes/AdminApk");
var ToggleSettingsRouter = require("./routes/ToggleSettings");
//#endregion

//#region ROUTES USE
app.use("/", AdminLoginRouter);
app.use("/MerchantLogin", MerchantLoginRouter);
app.use("/LoadLogin", LoadLoginRouter);
app.use("/CustomerAppApi", CustomerAppApiRouter);
app.use("/RiderAppApi", RiderAppApiRouter);
app.use("/MerchantAppApi", MerchantAppApiRouter);
app.use("/HubLogin", HubLoginRouter);
app.use("/RegRider", RegRiderRouter);
app.use("/RegMerchant", RegMerchantRouter);
app.use("/ToggleSettings", ToggleSettingsRouter);

// ✅ Apply JWT verification after public routes
app.use(verifyJWT);

app.use("/Index", AdminIndexRouter);
app.use("/AdminHubs", AdminHubsRouter);
app.use("/AdminLoadingStation", AdminLoadingStationRouter);
app.use("/AdminRiders", AdminRidersRouter);
app.use("/AdminMerchants", AdminMerchantsRouter);
app.use("/AdminShareholders", AdminShareholdersRouter);
app.use("/MerchantIndex", MerchantIndexRouter);
app.use("/MerchantProducts", MerchantProductsRouter);
app.use("/MerchantCategory", MerchantCategoryRouter);
app.use("/MerchantSize", MerchantSizeRouter);
app.use("/MerchantCombo", MerchantComboRouter);
app.use("/MerchantSolo", MerchantSoloRouter);
app.use("/MerchantItem", MerchantItemRouter);
app.use("/MerchantExtra", MerchantExtraRouter);
app.use("/MerchantInventory", MerchantInventoryRouter);
app.use("/MerchantOrders", MerchantOrdersRouter);
app.use("/MerchantToApproved", MerchantToApprovedRouter);
app.use("/LoadIndex", LoadIndexRouter);
app.use("/LoadTopUp", LoadTopUpRouter);
app.use("/LoadRiders", LoadRidersRouter);
app.use("/MerchantToOut", MerchantToOutRouter);
app.use("/MerchantCmpltOrders", MerchantCmpltOrdersRouter);
app.use("/MerchantProfile", MerchantProfileRouter);
app.use("/HubIndex", HubIndexRouter);
app.use("/HubMerchPrioRider", HubMerchPrioRiderRouter);
app.use("/AdminRiderHub", AdminRiderHubRouter);
app.use("/AdminMerchantHub", AdminMerchantHubRouter);
app.use("/HubLoadStation", HubLoadStationRouter);
app.use("/HubRiderLoadStation", HubRiderLoadStationRouter);
app.use("/AdminRiderApplicant", AdminRiderApplicantRouter);
app.use("/AdminMerchantApplicant", AdminMerchantApplicantRouter);
app.use("/AdminApk", AdminApkRouter);
//#endregion

// 404 handler
app.use(express.static(path.join(__dirname, 'public')));
app.use(function (req, res, next) {
  next(createError(404));
});

// Global error handler
app.use(function (err, req, res, next) {
  res.locals.message = err.message;
  res.locals.error = req.app.get("env") === "development" ? err : {};

  logger.error(err.message);

  res.status(err.status || 500);
  res.render("error");
});

module.exports = app;
