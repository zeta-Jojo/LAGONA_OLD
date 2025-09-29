'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up (queryInterface, Sequelize) {
    await queryInterface.bulkInsert('registration_settings', [{
      rs_rider: 0,
      rs_merchant: 0,
      rs_createdAt: new Date(),
      rs_updatedAt: new Date()
    }], {});
  },

  async down (queryInterface, Sequelize) {
    await queryInterface.bulkDelete('registration_settings', null, {});
  }
};
