var roleacess = [
  {
    role: "Admin",
    routes: [
      {
        layout: "AdminIndexLayout",
      },
      {
        layout: "AdminHubsLayout",
      },
      {
        layout: "AdminLoadingStationLayout",
      },
      {
        layout: "AdminRidersLayout",
      },
      {
        layout: "AdminMerchantsLayout",
      },
      {
        layout: "AdminShareholdersLayout",
      },
      {
        layout: "AdminRiderHubLayout",
      },
      {
        layout: "AdminMerchantHubLayout",
      },
      {
        layout: "AdminMerchantApplicantLayout",
      },
      {
        layout: "AdminRiderApplicantLayout",
      },
      {
        layout: "AdminApkLayout",
      },
      // {
      //   layout: "approvedapplicationlayout",
      // },
      // {
      //   layout: "master_gradeslayout",
      // },
    ],
  },
  {
    role: "Merchant",
    routes: [
      {
        layout: "MerchantIndexLayout",
      },
      {
        layout: "MerchantProductsLayout",
      },
      {
        layout: "MerchantCategoryLayout",
      },
      {
        layout: "MerchantProductsLayout",
      },
      {
        layout: "MerchantComboLayout",
      },
      {
        layout: "MerchantSoloLayout",
      },
      {
        layout: "MerchantItemLayout",
      },
      {
        layout: "MerchantExtraLayout",
      },
      {
        layout: "MerchantInventoryLayout",
      },
      {
        layout: "MerchantOrdersLayout",
      },
      {
        layout: "MerchantToApprovedLayout",
      },
      {
        layout: "MerchantToOutLayout",
      },
      {
        layout: "MerchantCmpltOrdersLayout",
      },
      {
        layout: "MerchantProfileLayout",
      },
    ],
  },
  {
    role: "Load Station",
    routes: [
      {
        layout: "LoadIndexLayout",
      },
      {
        layout: "LoadTopUpLayout",
      },
      {
        layout: "LoadRidersLayout",
      },
      // {
      //   layout: "testpermitlayout",
      // },
      // {
      //   layout: "ojtreqabsentlayout",
      // },
      // {
      //   layout: "ojtprofilelayout",
      // },
    ],
  },
  {
    role: "Hub Station",
    routes: [
      {
        layout: "HubIndexLayout",
      },
      {
        layout: "HubMerchPrioRiderLayout",
      },
      {
        layout: "HubLoadStationLayout",
      },
      {
        layout: "HubRiderLoadStationLayout",
      },
      // {
      //   layout: "ojtreqabsentlayout",
      // },
      // {
      //   layout: "ojtprofilelayout",
      // },
    ],
  },
];


exports.AdminValidator = function (req, res, layout) {

  let ismatch = false;
  let counter = 0;
  if (req.session.accesstype == "Admin" && layout == "IndexLayout") {
    console.log("hit");
    return res.render(`${layout}`, {
      image: req.session.image,
      admin_id: req.session.admin_id,
      fullname: req.session.fullname,
      role_type: req.session.role_type,
      status: req.session.status,
    });
  } else {
    roleacess.forEach((key, item) => {
      counter += 1;
      var routes = key.routes;

      routes.forEach((value, index) => {

        if (key.role == req.session.role_type && value.layout == layout) {
          console.log("Role: ", req.session.role_type, "Layout: ", layout);
          ismatch = true;

          return res.render(`${layout}`, {
            image: req.session.image,
            admin_id: req.session.admin_id,
            fullname: req.session.fullname,
            role_type: req.session.role_type,
            status: req.session.status,
          });
        }
      });

      if (counter == roleacess.length) {
        if (!ismatch) {
          res.redirect("/Adminlogin");
        }
      }
    });
  }
};

exports.MerchantValidator = function (req, res, layout) {

  let ismatch = false;
  let counter = 0;
  if (req.session.accesstype == "Merchant" && layout == "MerchantIndex") {
    console.log("hit");
    return res.render(`${layout}`, {
      image: req.session.image,
      merchant_id: req.session.merchant_id,
      merchant_code: req.session.merchant_code,
      fullname: req.session.fullname,
      role_type: req.session.role_type,
      status: req.session.status,
    });
  } else {
    roleacess.forEach((key, item) => {
      counter += 1;
      var routes = key.routes;

      routes.forEach((value, index) => {

        if (key.role == req.session.role_type && value.layout == layout) {
          console.log("Role: ", req.session.role_type, "Layout: ", layout);
          ismatch = true;

          return res.render(`${layout}`, {
            image: req.session.image,
            merchant_id: req.session.merchant_id,
            merchant_code: req.session.merchant_code,
            fullname: req.session.fullname,
            role_type: req.session.role_type,
            status: req.session.status,
          });
        }
      });

      if (counter == roleacess.length) {
        if (!ismatch) {
          res.redirect("/Merchantlogin");
        }
      }
    });
  }
};

exports.LoadStationValidator = function (req, res, layout) {

  let ismatch = false;
  let counter = 0;
  if (req.session.accesstype == "Load Station" && layout == "LoadIndex") {
    console.log("hit");
    return res.render(`${layout}`, {
      station_id: req.session.station_id,
      code: req.session.code,
      load_name: req.session.load_name,
      role_type: req.session.role_type,
      status: req.session.status,
    });
  } else {
    roleacess.forEach((key, item) => {
      counter += 1;
      var routes = key.routes;

      routes.forEach((value, index) => {

        if (key.role == req.session.role_type && value.layout == layout) {
          console.log("Role: ", req.session.role_type, "Layout: ", layout);
          ismatch = true;

          return res.render(`${layout}`, {
            station_id: req.session.station_id,
            code: req.session.code,
            load_name: req.session.load_name,
            role_type: req.session.role_type,
            status: req.session.status,
          });
        }
      });

      if (counter == roleacess.length) {
        if (!ismatch) {
          res.redirect("/LoadLogin");
        }
      }
    });
  }
};


exports.HubStationValidator = function (req, res, layout) {

  let ismatch = false;
  let counter = 0;
  if (req.session.accesstype == "Hub Station" && layout == "HubIndex") {
    console.log("hit");
    return res.render(`${layout}`, {
      hub_id: req.session.hub_id,
      code: req.session.code,
      hub_name: req.session.hub_name,
      role_type: req.session.role_type,
      status: req.session.status,
    });
  } else {
    roleacess.forEach((key, item) => {
      counter += 1;
      var routes = key.routes;

      routes.forEach((value, index) => {

        if (key.role == req.session.role_type && value.layout == layout) {
          console.log("Role: ", req.session.role_type, "Layout: ", layout);
          ismatch = true;

          return res.render(`${layout}`, {
            hub_id: req.session.hub_id,
            code: req.session.code,
            hub_name: req.session.hub_name,
            role_type: req.session.role_type,
            status: req.session.status,
          });
        }
      });

      if (counter == roleacess.length) {
        if (!ismatch) {
          res.redirect("/HubLogin");
        }
      }
    });
  }
};

