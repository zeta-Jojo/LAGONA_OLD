'use strict';

module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('master_hub_station', {
      msh_hub_id: {
        type: Sequelize.INTEGER,
        primaryKey: true,
        autoIncrement: true,
        allowNull: false
      },
      msh_hub_name: {
        type: Sequelize.STRING(255)
      },
      msh_hub_code: {
        type: Sequelize.STRING(255)
      },
      msh_qr_code: {
        type: Sequelize.TEXT('long')
      },
      msh_owner_name: {
        type: Sequelize.STRING(255)
      },
      msh_hub_address: {
        type: Sequelize.STRING(255)
      },
      msh_phone_number: {
        type: Sequelize.STRING(255)
      },
      msh_email: {
        type: Sequelize.STRING(255)
      },
      msh_budget: {
        type: Sequelize.DECIMAL(10, 2)
      },
      msh_username: {
        type: Sequelize.STRING(255)
      },
      msh_password: {
        type: Sequelize.TEXT
      },
      msh_otp: {
        type: Sequelize.STRING(255)
      },
      msh_forgot_pass_token: {
        type: Sequelize.TEXT('long')
      },
      msh_forgot_pass_exp: {
        type: Sequelize.DATE
      },
      msh_status: {
        type: Sequelize.STRING(255)
      },
      msh_create_date: {
        type: Sequelize.DATE
      }
    });
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.dropTable('master_hub_station');
  }
};
