'use strict';

module.exports = {
  up: async (queryInterface, Sequelize) => {
    await queryInterface.createTable('payment_buffer', {
      pb_payment_id: {
        type: Sequelize.INTEGER,
        primaryKey: true,
        autoIncrement: true,
        allowNull: false
      },
      pb_payment_type: {
        type: Sequelize.STRING(255),
        allowNull: false
      },
      pb_order_id: {
        type: Sequelize.INTEGER,
        references: {
          model: 'master_order',
          key: 'mo_order_id'
        },
        allowNull: false
      },
      pb_order_placed: {
        type: Sequelize.DATE,
        allowNull: false,
        defaultValue: Sequelize.literal('CURRENT_TIMESTAMP')
      },
      pb_order_paid: {
        type: Sequelize.DATE,
        allowNull: true,
        defaultValue: Sequelize.literal('CURRENT_TIMESTAMP')
      },
      pb_status: {
        type: Sequelize.ENUM('Payment Waiting', 'Payment Expired', 'Payment Paid', 'Payment Pending'),
        allowNull: false
      }
    });
  },

  down: async (queryInterface, Sequelize) => {
    await queryInterface.dropTable('payment_buffer');
  }
};
