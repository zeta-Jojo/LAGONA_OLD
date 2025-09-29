const swaggerJsDoc = require("swagger-jsdoc");

const swaggerPadala = {
  definition: {
    openapi: "3.0.0",
    info: {
      title: "LAGONA-EXPRESS API Padala Documentation",
      version: "1.0.0",
      description: "API documentation for Padala Mobile App",
    },
  },
  apis: ["./document/padala.swagger.js"], 
};

const swaggerDocsPadala = swaggerJsDoc(swaggerPadala);
module.exports = swaggerDocsPadala;

//#region Customer Api

//#endregion


//#region Rider Api 


//#endregion