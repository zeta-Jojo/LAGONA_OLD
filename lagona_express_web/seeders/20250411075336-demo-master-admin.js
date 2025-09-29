'use strict';

module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.bulkInsert('master_admin', [
      {
        ma_admin_id: 1,
        ma_image: 'sample.jpg',
        ma_first_name: 'John',
        ma_middle_name: 'A.',
        ma_last_name: 'Doe',
        ma_mobile_no: '1234567890',
        ma_email: 'john.doe@example.com',
        ma_create_date: '2024-04-11',
        ma_create_by: 'system',
        ma_status: 'Active'
      }
    ], {});
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.bulkDelete('master_admin', null, {});
  }
};
