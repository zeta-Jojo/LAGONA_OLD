'use strict';

module.exports = {
  up: async (queryInterface, Sequelize) => {
    await queryInterface.createTable('customer_cart', {
      cc_cart_id: {
        type: Sequelize.INTEGER,
        primaryKey: true,
        autoIncrement: true,
        allowNull: false
      },
      cc_customer_id: {
        type: Sequelize.INTEGER,
        references: {
          model: 'master_customer',
          key: 'mc_customer_id'
        },
        allowNull: false
      },
      cc_product_id: {
        type: Sequelize.INTEGER,
        references: {
          model: 'master_product',
          key: 'mp_product_id'
        },
        allowNull: false
      },
      cc_merchant_id: {
        type: Sequelize.INTEGER,
        references: {
          model: 'master_merchant',
          key: 'mm_merchant_id'
        },
        allowNull: false
      },
      cc_cart_qty: {
        type: Sequelize.INTEGER,
        allowNull: false
      },
      cc_cart_order_type: {
        type: Sequelize.INTEGER,
        allowNull: false
      },
      cc_create_date: {
        type: Sequelize.DATE,
        allowNull: false,
        defaultValue: Sequelize.literal('CURRENT_TIMESTAMP')
      },
      cc_cart_status: {
        type: Sequelize.STRING(255),
        allowNull: true
      },
    });
  },

  down: async (queryInterface, Sequelize) => {
    await queryInterface.dropTable('customer_cart');
  }
};
