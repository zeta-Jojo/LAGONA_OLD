'use strict';

module.exports = {
  up: async (queryInterface, Sequelize) => {
    await queryInterface.createTable('rider_registration', {
      rr_rider_id: {
        type: Sequelize.INTEGER,
        primaryKey: true,
        autoIncrement: true,
        allowNull: false
      },
      rr_rider_code: {
        type: Sequelize.STRING(255),
        allowNull: true
      },
      rr_hub_id: {
        type: Sequelize.INTEGER,
        references: {
          model: 'master_hub_station',
          key: 'msh_hub_id'
        },
        allowNull: true
      },
      rr_load_id: {
        type: Sequelize.INTEGER,
        references: {
          model: 'master_load_station',
          key: 'mls_station_id'
        },
        allowNull: true
      },
      rr_first_name: {
        type: Sequelize.STRING(255),
        allowNull: true
      },
      rr_middle_name: {
        type: Sequelize.STRING(255),
        allowNull: true
      },
      rr_last_name: {
        type: Sequelize.STRING(255),
        allowNull: true
      },
      rr_address: {
        type: Sequelize.STRING(255),
        allowNull: true
      },
      rr_mobile_number: {
        type: Sequelize.STRING(12),
        allowNull: true
      },
      rr_email: {
        type: Sequelize.STRING(255),
        allowNull: true
      },
      rr_rider_otp: {
        type: Sequelize.TEXT('long'),
        allowNull: true
      },
      rr_rider_otp_valid: {
        type: Sequelize.DATE,
        allowNull: true
      },
      rr_rider_status: {
        type: Sequelize.STRING(50),
        allowNull: true
      },
      rr_user_name: {
        type: Sequelize.TEXT('long'),
        allowNull: true
      },
      rr_password: {
        type: Sequelize.TEXT('long'),
        allowNull: true
      },
      rr_rider_selfie: {
        type: Sequelize.TEXT('long'),
        allowNull: true
      },
      rr_driver_license: {
        type: Sequelize.TEXT('long'),
        allowNull: true
      },
      rr_OR: {
        type: Sequelize.TEXT('long'),
        allowNull: true
      },
      rr_CR: {
        type: Sequelize.TEXT('long'),
        allowNull: true
      },
      rr_vehicle_image: {
        type: Sequelize.TEXT('long'),
        allowNull: true
      },
      rr_vehicle_type: {
        type: Sequelize.STRING(50),
        allowNull: true
      },
      rr_rider_account_status: {
        type: Sequelize.STRING(50),
        allowNull: true
      },
      rr_rider_registration_date: {
        type: Sequelize.DATE,
        allowNull: true
      },
      rr_forgot_pass_token: {
        type: Sequelize.TEXT('long'),
        allowNull: true
      },
      rr_forgot_pass_exp: {
        type: Sequelize.DATE,
        allowNull: true
      },
      rr_budget: {
        type: Sequelize.DECIMAL(10, 2),
        allowNull: true
      },
      rr_gender: {
        type: Sequelize.STRING(10),
        allowNull: true
      },
      rr_license_code: {
        type: Sequelize.STRING(50),
        allowNull: true
      },
      rr_longitude: {
        type: Sequelize.DECIMAL(10, 7),
        allowNull: true
      },
      rr_latitude: {
        type: Sequelize.DECIMAL(10, 7),
        allowNull: true
      },
      rr_fcm_token: {
        type: Sequelize.TEXT,
        allowNull: true
      },
    });
  },

  down: async (queryInterface, Sequelize) => {
    await queryInterface.dropTable('rider_registration');
  }
};
