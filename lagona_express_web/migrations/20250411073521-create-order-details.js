'use strict';

module.exports = {
  up: async (queryInterface, Sequelize) => {
    await queryInterface.createTable('order_details', {
      od_details_id: {
        type: Sequelize.INTEGER,
        primaryKey: true,
        autoIncrement: true,
        allowNull: false
      },
      od_order_id: {
        type: Sequelize.INTEGER,
        references: {
          model: 'master_order',
          key: 'mo_order_id'
        },
        allowNull: false
      },
      od_order_category: {
        type: Sequelize.STRING(50),
        allowNull: true
      },
      od_product_id: {
        type: Sequelize.INTEGER,
        allowNull: true
      },
      od_quantity: {
        type: Sequelize.INTEGER,
        allowNull: true
      },
      od_status: {
        type: Sequelize.STRING(50),
        allowNull: true
      },
      od_create_date: {
        type: Sequelize.DATE,
        allowNull: false,
        defaultValue: Sequelize.literal('CURRENT_TIMESTAMP')
      }
    });
  },

  down: async (queryInterface, Sequelize) => {
    await queryInterface.dropTable('order_details');
  }
};
