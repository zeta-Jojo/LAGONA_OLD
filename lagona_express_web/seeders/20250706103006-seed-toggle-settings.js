'use strict';

module.exports = {
  up: async (queryInterface, Sequelize) => {
    await queryInterface.bulkInsert('toggle_settings', [
      {
        tst_type: 'is_production',
        tst_status: false,
        tst_update: new Date(),
        tst_create_date: new Date(),
      }
    ], {});
  },

  down: async (queryInterface, Sequelize) => {
    await queryInterface.bulkDelete('toggle_settings', {
      tst_type: 'is_production'
    }, {});
  }
};
