'use strict';

module.exports = {
  up: async (queryInterface, Sequelize) => {
    await queryInterface.sequelize.query(`INSERT INTO \`load_station_reload\` VALUES (2,1,'HNY7YAVY3J',15.00,NULL,'Credited','2025-02-05 19:53:00','2025-02-05 19:53:00'),(3,1,'AHUQ7DZPV4',15.00,NULL,'Credited','2025-02-05 20:05:00','2025-02-05 20:05:00'),(4,2,'T5S82NVU2I',1.00,NULL,'Credited','2025-02-05 20:08:00','2025-02-05 20:08:00'),(5,1,'pwzQgcuZqb',5000.00,NULL,'Credited','2025-03-07 02:02:00','2025-03-07 02:02:00');
`);
  },

  down: async (queryInterface, Sequelize) => {
    await queryInterface.sequelize.query(`
      DELETE FROM \`load_station_reload\`;
    `);
  }
};
