'use strict';

module.exports = {
  up: async (queryInterface, Sequelize) => {
    await queryInterface.createTable('canceled_orders', {
      co_canceled_id: {
        type: Sequelize.INTEGER,
        primaryKey: true,
        autoIncrement: true,
        allowNull: false
      },
      co_order_id: {
        type: Sequelize.INTEGER,
        allowNull: false,
        references: {
          model: 'master_order',
          key: 'mo_order_id'
        },
      },
      co_merchant_id: {
        type: Sequelize.INTEGER,
        references: {
          model: 'master_merchant',
          key: 'mm_merchant_id'
        },
        allowNull: false
      },
      co_customer_id: {
        type: Sequelize.INTEGER,
        references: {
          model: 'master_customer',
          key: 'mc_customer_id'
        },
        allowNull: false
      },
      co_address_id: {
        type: Sequelize.INTEGER,
        references: {
          model: 'customer_address',
          key: 'ca_address_id'
        },
        allowNull: false
      },
      co_order_details: {
        type: Sequelize.TEXT('long'),
        allowNull: false
      },
      co_order_type: {
        type: Sequelize.STRING(50),
        allowNull: true
      },
      co_order_note: {
        type: Sequelize.TEXT('long'),
        allowNull: true
      },
      co_del_fee: {
        type: Sequelize.DECIMAL(10, 2),
        allowNull: true
      },
      co_order_total: {
        type: Sequelize.DECIMAL(10, 2),
        allowNull: true
      },
      co_order_canceled_date: {
        type: Sequelize.DATE,
        allowNull: false,
        defaultValue: Sequelize.literal('CURRENT_TIMESTAMP')
      },
      co_order_status: {
        type: Sequelize.STRING(50),
        allowNull: true,
        defaultValue: 'Cancelled'
      }      
    });
  },

  down: async (queryInterface, Sequelize) => {
    await queryInterface.dropTable('canceled_orders');
  }
};
