'use strict';

module.exports = {
  up: async (queryInterface, Sequelize) => {
    await queryInterface.createTable('master_admin', {
      ma_admin_id: {
        type: Sequelize.INTEGER,
        autoIncrement: true,
        primaryKey: true,
        allowNull: false
      },
      ma_image: {
        type: Sequelize.TEXT('long')
      },
      ma_first_name: {
        type: Sequelize.STRING(255)
      },
      ma_middle_name: {
        type: Sequelize.STRING(255)
      },
      ma_last_name: {
        type: Sequelize.STRING(255)
      },
      ma_mobile_no: {
        type: Sequelize.STRING(255)
      },
      ma_email: {
        type: Sequelize.STRING(255)
      },
      ma_create_date: {
        type: Sequelize.DATE,
        defaultValue: Sequelize.literal('CURRENT_TIMESTAMP')
      },
      ma_create_by: {
        type: Sequelize.STRING(255)
      },
      ma_status: {
        type: Sequelize.STRING(255)
      }
    });
  },

  down: async (queryInterface, Sequelize) => {
    await queryInterface.dropTable('master_admin');
  }
};
