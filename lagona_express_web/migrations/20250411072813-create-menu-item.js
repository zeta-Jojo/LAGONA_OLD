'use strict';

module.exports = {
  up: async (queryInterface, Sequelize) => {
    await queryInterface.createTable('menu_item', {
      mi_item_id: {
        type: Sequelize.INTEGER,
        primaryKey: true,
        autoIncrement: true,
        allowNull: false
      },
      mi_item_name: {
        type: Sequelize.STRING(255),
        allowNull: false
      },
      mi_item_image: {
        type: Sequelize.TEXT('long'),
        allowNull: true
      },
      mi_size: {
        type: Sequelize.INTEGER,
        references: {
          model: 'menu_size',
          key: 'ms_size_id'
        },
        allowNull: false
      },
      mi_category_id: {
        type: Sequelize.INTEGER,
        references: {
          model: 'menu_category',
          key: 'mc_category_id'
        },
        allowNull: false
      },
      mi_merchant_id: {
        type: Sequelize.INTEGER,
        references: {
          model: 'master_merchant',
          key: 'mm_merchant_id'
        },
        allowNull: false
      },
      mi_description: {
        type: Sequelize.TEXT,
        allowNull: true
      },
      mi_item_price: {
        type: Sequelize.TEXT('long'),
        allowNull: true
      },
      mi_is_available: {
        type: Sequelize.STRING(50),
        allowNull: true
      },
      mi_created_at: {
        type: Sequelize.DATE,
        allowNull: false,
        defaultValue: Sequelize.literal('CURRENT_TIMESTAMP')
      },
    });
  },

  down: async (queryInterface, Sequelize) => {
    await queryInterface.dropTable('menu_item');
  }
};
