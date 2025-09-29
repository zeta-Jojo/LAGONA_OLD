'use strict';

module.exports = {
  up: async (queryInterface, Sequelize) => {
    await queryInterface.sequelize.query(`INSERT INTO \`menu_size\` VALUES (1,'Large','2025-02-06 22:21:00'),(2,'Small','2025-02-06 22:21:00'),(3,'Medium','2025-04-01 23:42:00');`);
  },

  down: async (queryInterface, Sequelize) => {
    await queryInterface.sequelize.query(`
      DELETE FROM \`menu_size\`;
    `);
  }
};
