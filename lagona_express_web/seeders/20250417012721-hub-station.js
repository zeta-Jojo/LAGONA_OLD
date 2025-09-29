'use strict';

module.exports = {
  up: async (queryInterface, Sequelize) => {
    await queryInterface.sequelize.query(`INSERT INTO \`master_hub_station\` VALUES (1,'Wendell Hub','O38P3',NULL,'Wendell','Sampl Address','Existing Phone Number','sample@gmail.com',202302.50,'samplehubuser','71379461e7d2efa3a03b3a5f337e7734',NULL,NULL,NULL,'Active','2025-02-04 22:05:00'),(2,'SAN PEDRO','oHXkg',NULL,'MJAY AVENTURADO','SAN PEDRO LAGUNA','09174138433','southsidemoto.ph@gmail.com',1000.00,'mjay','71379461e7d2efa3a03b3a5f337e7734',NULL,NULL,NULL,'Active','2025-03-13 03:57:00'),(3,'SPL - MJAY','0RwDl',NULL,'MJAY AVENTURADO','B7 L15 ZITA QUIRINO ST., GUEVARA SUBD., BRGY. SAN LORENZO RUIZ, SAN PEDRO, LAGUNA','09942511744','hardway.designs@gmail.com',1000.00,'mjayaventurado','71379461e7d2efa3a03b3a5f337e7734',NULL,NULL,NULL,'Active','2025-03-13 04:05:00'),(4,'DISTRICT23','8WMdB',NULL,'RICHIE LIM','STA ROSA ESTATES, STA ROSA LAGUNA','Existing Phone Number','srllagonaexpressnuvali@gmail.com',600000.00,'ching','71379461e7d2efa3a03b3a5f337e7734',NULL,NULL,NULL,'Active','2025-03-17 14:31:00'),(5,'BINAN HUB','o5RyM',NULL,'JOJO LAFORTEZA','B4 L18 4th Street','09174138433','southsidemoto.ph@gmail.com',100000.00,'joelaff','71379461e7d2efa3a03b3a5f337e7734',NULL,NULL,NULL,'Active','2025-03-17 17:33:00'),(6,'BINAN DANTE','ukuKh',NULL,'RODANTE ALVAREZ','TULAY BATO','09666029520','southsidemoto.ph@gmail.com',1000.00,'rodantealvarez','71379461e7d2efa3a03b3a5f337e7734',NULL,NULL,NULL,'Active','2025-03-17 18:02:00');
`);
  },

  down: async (queryInterface, Sequelize) => {
    await queryInterface.sequelize.query(`
      DELETE FROM \`master_hub_station\`;
    `);
  }
};
