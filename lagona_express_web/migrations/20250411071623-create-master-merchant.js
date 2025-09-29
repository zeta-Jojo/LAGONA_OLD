'use strict';

module.exports = {
  up: async (queryInterface, Sequelize) => {
    await queryInterface.createTable('master_merchant', {
      mm_merchant_id: {
        type: Sequelize.INTEGER,
        primaryKey: true,
        autoIncrement: true,
        allowNull: false
      },
      mm_merchant_code: {
        type: Sequelize.STRING(50),
        allowNull: true
      },
      mm_merchant_type: {
        type: Sequelize.STRING(255),
        allowNull: true
      },
      mm_merchant_fullname: {
        type: Sequelize.STRING(255),
        allowNull: true
      },
      mm_business_name: {
        type: Sequelize.STRING(255),
        allowNull: true
      },
      mm_business_branch: {
        type: Sequelize.STRING(255),
        allowNull: true
      },
      mm_merchant_address: {
        type: Sequelize.STRING(255),
        allowNull: true
      },
      mm_merchant_geo_code: {
        type: Sequelize.TEXT('long'),
        allowNull: true
      },
      mm_latitude: {
        type: Sequelize.TEXT('long'),
        allowNull: true
      },
      mm_longitude: {
        type: Sequelize.TEXT('long'),
        allowNull: true
      },
      mm_mobile: {
        type: Sequelize.STRING(255),
        allowNull: true
      },
      mm_email: {
        type: Sequelize.STRING(255),
        allowNull: true
      },
      mm_username: {
        type: Sequelize.STRING(255),
        allowNull: true
      },
      mm_password: {
        type: Sequelize.STRING(255),
        allowNull: true
      },
      mm_merchant_otp: {
        type: Sequelize.STRING(255),
        allowNull: true
      },
      mm_logo: {
        type: Sequelize.TEXT('long'),
        allowNull: true
      },
      mm_payment_qr_code: {
        type: Sequelize.TEXT('long'),
        allowNull: true
      },
      mm_gcash_number: {
        type: Sequelize.STRING(11),
        allowNull: true
      },
      mm_gcash_name: {
        type: Sequelize.STRING(50),
        allowNull: true
      },
      mm_sender_name: {
        type: Sequelize.STRING(255),
        allowNull: true
      },
      mm_sender_number: {
        type: Sequelize.STRING(255),
        allowNull: true
      },
      mm_status: {
        type: Sequelize.STRING(255),
        allowNull: true
      },
      mm_forgot_pass_token: {
        type: Sequelize.TEXT('long'),
        allowNull: true
      },
      mm_forgot_pass_exp: {
        type: Sequelize.DATE,
        allowNull: true
      },
      mm_create_date: {
        type: Sequelize.DATE,
        allowNull: true
      },
      mm_create_by: {
        type: Sequelize.STRING(255),
        allowNull: true
      },
      mm_prio_rider: {
        type: Sequelize.INTEGER,
        references: {
          model: 'master_rider',
          key: 'mr_rider_id'
        },
        allowNull: true
      },
      mm_hub_id: {
        type: Sequelize.INTEGER,
        references: {
          model: 'master_hub_station',
          key: 'msh_hub_id'
        },
        allowNull: true
      },
      mm_fcm_token: {
        type: Sequelize.TEXT,
        allowNull: true
      },
    });
  },

  down: async (queryInterface, Sequelize) => {
    await queryInterface.dropTable('master_merchant');
  }
};