'use strict';

module.exports = {
  up: async (queryInterface, Sequelize) => {
    await queryInterface.createTable('menu_item_size', {
      mis_item_id: {
        type: Sequelize.INTEGER,
        primaryKey: true,
        allowNull: false
      },
      mis_size_id: {
        type: Sequelize.INTEGER,
        primaryKey: true,
        allowNull: false,
        references: {
          model: 'menu_size',
          key: 'ms_size_id'
        }
      },
      mis_merchant_id: {
        type: Sequelize.INTEGER,
        primaryKey: true,
        allowNull: false,
        references: {
          model: 'master_merchant',
          key: 'mm_merchant_id'
        }
      },
      mis_price: {
        type: Sequelize.DECIMAL(10, 2),
        allowNull: false
      },
    });
  },

  down: async (queryInterface, Sequelize) => {
    await queryInterface.dropTable('menu_item_size');
  }
};
