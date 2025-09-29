'use strict';

module.exports = {
  up: async (queryInterface, Sequelize) => {
    await queryInterface.createTable('master_order', {
      mo_order_id: {
        type: Sequelize.INTEGER,
        primaryKey: true,
        autoIncrement: true,
        allowNull: false
      },
      mo_order_code: {
        type: Sequelize.STRING(50),
        allowNull: false
      },
      mo_merchant_id: {
        type: Sequelize.INTEGER,
        references: {
          model: 'master_merchant',
          key: 'mm_merchant_id'
        },
        allowNull: false
      },
      mo_customer_id: {
        type: Sequelize.INTEGER,
        references: {
          model: 'master_customer',
          key: 'mc_customer_id'
        },
        allowNull: false
      },
      mo_order_type: {
        type: Sequelize.STRING(50),
        allowNull: true
      },
      mo_order_type_charge: {
        type: Sequelize.DECIMAL(10, 2),
        allowNull: true
      },
      mo_order_details: {
        type: Sequelize.TEXT('long'),
        allowNull: true
      },
      mo_order_note: {
        type: Sequelize.TEXT('long'),
        allowNull: true
      },
      mo_delivery_fee: {
        type: Sequelize.DECIMAL(10, 2),
        allowNull: true
      },
      mo_order_fee: {
        type: Sequelize.DECIMAL(10, 2),
        allowNull: true
      },
      mo_lagona_fee: {
        type: Sequelize.DECIMAL(10, 2),
        allowNull: true
      },
      mo_order_total: {
        type: Sequelize.DECIMAL(10, 2),
        allowNull: false
      },
      mo_order_status: {
        type: Sequelize.STRING(50),
        allowNull: true
      },
      mo_estimated_time: {
        type: Sequelize.STRING(255),
        allowNull: true
      },
      mo_rider_completed: {
        type: Sequelize.INTEGER,
        allowNull: true,
        references: {
          model: 'master_rider', 
          key: 'mr_rider_id'
        },
      },
      mo_payment_screenshots: {
        type: Sequelize.TEXT('long'),
        allowNull: true
      },
      mo_paid_date: {
        type: Sequelize.DATE,
        allowNull: true
      },
      mo_approved_paid_date: {
        type: Sequelize.DATE,
        allowNull: true
      },
      mo_address_id: {
        type: Sequelize.INTEGER,
        references: {
          model: 'customer_address', 
          key: 'ca_address_id'
        },
        allowNull: true
      },
      mo_customer_complete: {
        type: Sequelize.DATE,
        allowNull: true
      },
      mo_order_placed: {
        type: Sequelize.DATE,
        allowNull: true
      },
    });
  },

  down: async (queryInterface, Sequelize) => {
    await queryInterface.dropTable('master_order');
  }
};
