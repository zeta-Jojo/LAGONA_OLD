'use strict';

module.exports = {
  up: async (queryInterface, Sequelize) => {
    await queryInterface.createTable('menu_combo', {
      mc_combo_id: {
        type: Sequelize.INTEGER,
        primaryKey: true,
        autoIncrement: true,
        allowNull: false
      },
      mc_merchant_id: {
        type: Sequelize.INTEGER,
        references: {
          model: 'master_merchant',
          key: 'mm_merchant_id'
        },
        allowNull: false
      },
      mc_meal_image: {
        type: Sequelize.TEXT('long'),
        allowNull: true
      },
      mc_combo_name: {
        type: Sequelize.STRING(255),
        allowNull: false
      },
      mc_description: {
        type: Sequelize.TEXT,
        allowNull: true
      },
      mc_price: {
        type: Sequelize.DECIMAL(10, 2),
        allowNull: false
      },
      mc_is_available: {
        type: Sequelize.STRING(50),
        allowNull: false
      },
      mc_created_at: {
        type: Sequelize.DATE,
        allowNull: false,
        defaultValue: Sequelize.literal('CURRENT_TIMESTAMP')
      },
    });
  },

  down: async (queryInterface, Sequelize) => {
    await queryInterface.dropTable('menu_combo');
  }
};
