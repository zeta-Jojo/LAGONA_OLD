'use strict';

module.exports = {
  up: async (queryInterface, Sequelize) => {
    await queryInterface.createTable('customer_address', {
      ca_address_id: {
        type: Sequelize.INTEGER,
        autoIncrement: true,
        primaryKey: true,
        allowNull: false,
      },
      ca_customer_id: {
        type: Sequelize.INTEGER,
        allowNull: false,
        references: {
          model: 'master_customer',
          key: 'mc_customer_id',
        },
      },
      ca_address: {
        type: Sequelize.TEXT('long'),
        allowNull: true,
      },
      ca_geo_code: {
        type: Sequelize.TEXT('long'),
        allowNull: true,
      },
      ca_latitude: {
        type: Sequelize.TEXT('long'),
        allowNull: true,
      },
      ca_longitude: {
        type: Sequelize.TEXT('long'),
        allowNull: true,
      },
      ca_type: {
        type: Sequelize.STRING(255),
        allowNull: true,
      },
      ca_status: {
        type: Sequelize.STRING(255),
        allowNull: true,
      },
      ca_create_date: {
        type: Sequelize.DATE,
        allowNull: false,
        defaultValue: Sequelize.literal('CURRENT_TIMESTAMP'),
      },
    });
  },

  down: async (queryInterface, Sequelize) => {
    await queryInterface.dropTable('customer_address');
  }
};
