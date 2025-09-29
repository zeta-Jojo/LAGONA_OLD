'use strict';

module.exports = {
  up: async (queryInterface, Sequelize) => {
    await queryInterface.createTable('master_rider', {
      mr_rider_id: {
        type: Sequelize.INTEGER,
        primaryKey: true,
        autoIncrement: true,
        allowNull: false
      },
      mr_rider_code: {
        type: Sequelize.STRING(255),
        allowNull: true
      },
      mr_hub_id: {
        type: Sequelize.INTEGER,
        references: {
          model: 'master_hub_station',
          key: 'msh_hub_id'
        },
        allowNull: true
      },
      mr_load_id: {
        type: Sequelize.INTEGER,
        references: {
          model: 'master_load_station',
          key: 'mls_station_id'
        },
        allowNull: true
      },
      mr_first_name: {
        type: Sequelize.STRING(255),
        allowNull: true
      },
      mr_middle_name: {
        type: Sequelize.STRING(255),
        allowNull: true
      },
      mr_last_name: {
        type: Sequelize.STRING(255),
        allowNull: true
      },
      mr_address: {
        type: Sequelize.STRING(255),
        allowNull: true
      },
      mr_mobile_number: {
        type: Sequelize.STRING(12),
        allowNull: true
      },
      mr_email: {
        type: Sequelize.STRING(255),
        allowNull: true
      },
      mr_rider_otp: {
        type: Sequelize.TEXT('long'),
        allowNull: true
      },
      mr_rider_otp_valid: {
        type: Sequelize.DATE,
        allowNull: true
      },
      mr_rider_status: {
        type: Sequelize.STRING(50),
        allowNull: true
      },
      mr_user_name: {
        type: Sequelize.TEXT('long'),
        allowNull: true
      },
      mr_password: {
        type: Sequelize.TEXT('long'),
        allowNull: true
      },
      mr_rider_selfie: {
        type: Sequelize.TEXT('long'),
        allowNull: true
      },
      mr_driver_license: {
        type: Sequelize.TEXT('long'),
        allowNull: true
      },
      mr_OR: {
        type: Sequelize.TEXT('long'),
        allowNull: true
      },
      mr_CR: {
        type: Sequelize.TEXT('long'),
        allowNull: true
      },
      mr_vehicle_image: {
        type: Sequelize.TEXT('long'),
        allowNull: true
      },
      mr_vehicle_type: {
        type: Sequelize.STRING(50),
        allowNull: true
      },
      mr_rider_account_status: {
        type: Sequelize.STRING(50),
        allowNull: true
      },
      mr_rider_registration_date: {
        type: Sequelize.DATE,
        allowNull: true
      },
      mr_forgot_pass_token: {
        type: Sequelize.TEXT('long'),
        allowNull: true
      },
      mr_forgot_pass_exp: {
        type: Sequelize.DATE,
        allowNull: true
      },
      mr_budget: {
        type: Sequelize.DECIMAL(10, 2),
        allowNull: true
      },
      mr_gender: {
        type: Sequelize.STRING(10),
        allowNull: true
      },
      mr_license_code: {
        type: Sequelize.STRING(50),
        allowNull: true
      },
      mr_longitude: {
        type: Sequelize.DECIMAL(10, 7),
        allowNull: true
      },
      mr_latitude: {
        type: Sequelize.DECIMAL(10, 7),
        allowNull: true
      },
      mr_fcm_token: {
        type: Sequelize.TEXT,
        allowNull: true
      },
    });
  },

  down: async (queryInterface, Sequelize) => {
    await queryInterface.dropTable('master_rider');
  }
};
