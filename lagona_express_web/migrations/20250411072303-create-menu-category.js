'use strict';

module.exports = {
  up: async (queryInterface, Sequelize) => {
    await queryInterface.createTable('menu_category', {
      mc_category_id: {
        type: Sequelize.INTEGER,
        primaryKey: true,
        autoIncrement: true,
        allowNull: false
      },
      mc_category_merchant_id: {
        type: Sequelize.INTEGER,
        references: {
          model: 'master_merchant',
          key: 'mm_merchant_id'
        },
        allowNull: false
      },
      mc_category_name: {
        type: Sequelize.STRING(100),
        allowNull: false
      },
      mc_category_description: {
        type: Sequelize.TEXT('long'),
        allowNull: true
      },
      mc_created_at: {
        type: Sequelize.DATE,
        allowNull: false,
        defaultValue: Sequelize.literal('CURRENT_TIMESTAMP')
      },
    });
  },

  down: async (queryInterface, Sequelize) => {
    await queryInterface.dropTable('menu_category');
  }
};
