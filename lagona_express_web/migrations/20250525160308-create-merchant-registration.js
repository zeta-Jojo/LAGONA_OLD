'use strict';

module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('merchant_registration', {
      mr_merchant_id: {
        type: Sequelize.INTEGER,
        allowNull: false,
        primaryKey: true,
        autoIncrement: true,
      },
      mr_merchant_type: {
        type: Sequelize.STRING(255),
        allowNull: true,
      },
      mr_merchant_fullname: {
        type: Sequelize.STRING(255),
        allowNull: true,
      },
      mr_business_name: {
        type: Sequelize.STRING(255),
        allowNull: true,
      },
      mr_business_branch: {
        type: Sequelize.STRING(255),
        allowNull: true,
      },
      mr_merchant_address: {
        type: Sequelize.STRING(255),
        allowNull: true,
      },
      mr_mobile: {
        type: Sequelize.STRING(255),
        allowNull: true,
      },
      mr_email: {
        type: Sequelize.STRING(255),
        allowNull: true,
      },
      mr_payment_qr_code: {
        type: Sequelize.TEXT('long'),
        allowNull: true,
      },
      mr_logo: {
        type: Sequelize.TEXT('long'),
        allowNull: true,
      },
      mr_gcash_number: {
        type: Sequelize.STRING(11),
        allowNull: true,
      },
      mr_gcash_name: {
        type: Sequelize.STRING(50),
        allowNull: true,
      },
      mr_status: {
        type: Sequelize.STRING(50),
        allowNull: true,
      },
    });
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.dropTable('merchant_registration');
  }
};
