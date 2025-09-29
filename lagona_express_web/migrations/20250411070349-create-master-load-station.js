'use strict';

module.exports = {
  up: async (queryInterface, Sequelize) => {
    await queryInterface.createTable('master_load_station', {
      mls_station_id: {
        type: Sequelize.INTEGER,
        autoIncrement: true,
        primaryKey: true,
        allowNull: false,
      },
      mls_hub_id: {
        type: Sequelize.INTEGER,
        allowNull: false,
        references: {
          model: 'master_hub_station',
          key: 'msh_hub_id',
        },
      },
      mls_load_name: {
        type: Sequelize.STRING(255),
        allowNull: true,
      },
      mls_load_code: {
        type: Sequelize.STRING(255),
        allowNull: true,
      },
      mls_qr_code: {
        type: Sequelize.TEXT('long'),
        allowNull: true,
      },
      mls_owner_name: {
        type: Sequelize.STRING(255),
        allowNull: true,
      },
      mls_load_address: {
        type: Sequelize.STRING(255),
        allowNull: true,
      },
      mls_phone_number: {
        type: Sequelize.STRING(255),
        allowNull: true,
      },
      mls_email: {
        type: Sequelize.STRING(255),
        allowNull: true,
      },
      mls_budget: {
        type: Sequelize.DECIMAL(10, 2),
        allowNull: true,
      },
      mls_username: {
        type: Sequelize.STRING(255),
        allowNull: true,
      },
      mls_password: {
        type: Sequelize.TEXT,
        allowNull: true,
      },
      mls_otp: {
        type: Sequelize.STRING(255),
        allowNull: true,
      },
      mls_forgot_pass_token: {
        type: Sequelize.TEXT('long'),
        allowNull: true,
      },
      mls_forgot_pass_exp: {
        type: Sequelize.DATE,
        allowNull: true,
      },
      mls_status: {
        type: Sequelize.STRING(255),
        allowNull: true,
      },
      mls_create_date: {
        type: Sequelize.DATE,
        allowNull: false,
        defaultValue: Sequelize.literal('CURRENT_TIMESTAMP'),
      },
      mls_notes: {
        type: Sequelize.TEXT('long'),
        allowNull: true,
      },
    });
  },

  down: async (queryInterface, Sequelize) => {
    await queryInterface.dropTable('master_load_station');
  }
};
