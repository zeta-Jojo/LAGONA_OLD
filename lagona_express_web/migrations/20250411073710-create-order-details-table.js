'use strict';

module.exports = {
  up: async (queryInterface, Sequelize) => {
    await queryInterface.createTable('order_details_table', {
      odt_details_id: {
        type: Sequelize.INTEGER,
        primaryKey: true,
        autoIncrement: true,
        allowNull: false
      },
      odt_order_id: {
        type: Sequelize.INTEGER,
        references: {
          model: 'master_order',
          key: 'mo_order_id'
        },
        allowNull: false
      },
      odt_product_id: {
        type: Sequelize.INTEGER,
        references: {
          model: 'master_product',
          key: 'mp_product_id'
        },
        allowNull: true
      },
      odt_extra_id: {
        type: Sequelize.INTEGER,
        references: {
          model: 'menu_extras',
          key: 'me_extra_id'
        },
        allowNull: true
      },
      odt_combo_id: {
        type: Sequelize.INTEGER,
        references: {
          model: 'menu_combo',
          key: 'mc_combo_id'
        },
        allowNull: true
      },
      odt_solo_id: {
        type: Sequelize.INTEGER,
        references: {
          model: 'menu_solo',
          key: 'ms_solo_id'
        },
        allowNull: true
      },
      odt_item_id: {
        type: Sequelize.INTEGER,
        references: {
          model: 'menu_item',
          key: 'mi_item_id'
        },
        allowNull: true
      },
      odt_quantity: {
        type: Sequelize.INTEGER,
        allowNull: false
      },
      odt_status: {
        type: Sequelize.STRING(50),
        allowNull: true
      },
      odt_create_date: {
        type: Sequelize.DATE,
        allowNull: false,
        defaultValue: Sequelize.literal('CURRENT_TIMESTAMP')
      }
    });
  },

  down: async (queryInterface, Sequelize) => {
    await queryInterface.dropTable('order_details_table');
  }
};
