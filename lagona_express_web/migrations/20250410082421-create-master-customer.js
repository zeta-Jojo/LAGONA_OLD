'use strict';

module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('master_customer', {
      mc_customer_id: {
        type: Sequelize.INTEGER,
        primaryKey: true,
        autoIncrement: true,
        allowNull: false
      },
      mc_first_name: {
        type: Sequelize.STRING(255)
      },
      mc_middle_name: {
        type: Sequelize.STRING(255)
      },
      mc_last_name: {
        type: Sequelize.STRING(255)
      },
      mc_valid_id: {
        type: Sequelize.TEXT('long')
      },
      mc_email: {
        type: Sequelize.STRING(255)
      },
      mc_username: {
        type: Sequelize.STRING(255)
      },
      mc_password: {
        type: Sequelize.STRING(255)
      },
      mc_mobile: {
        type: Sequelize.STRING(255)
      },
      mc_otp: {
        type: Sequelize.TEXT('long')
      },
      mc_otp_valid: {
        type: Sequelize.DATE
      },
      mc_forgot_pass_token: {
        type: Sequelize.TEXT('long')
      },
      mc_forgot_pass_exp: {
        type: Sequelize.DATE
      },
      mc_create_date: {
        type: Sequelize.DATE
      },
      mc_status: {
        type: Sequelize.STRING(45)
      },
      mc_fcm_token: {
        type: Sequelize.TEXT
      }
    });
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.dropTable('master_customer');
  }
};
