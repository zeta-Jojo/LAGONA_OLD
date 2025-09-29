'use strict';

module.exports = {
  up: async (queryInterface, Sequelize) => {
    await queryInterface.createTable('menu_solo', {
      ms_solo_id: {
        type: Sequelize.INTEGER,
        primaryKey: true,
        autoIncrement: true,
        allowNull: false
      },
      ms_merchant_id: {
        type: Sequelize.INTEGER,
        references: {
          model: 'master_merchant',
          key: 'mm_merchant_id'
        },
        allowNull: false
      },
      ms_meal_image: {
        type: Sequelize.TEXT('long'),
        allowNull: true
      },
      ms_solo_name: {
        type: Sequelize.STRING(255),
        allowNull: false
      },
      ms_description: {
        type: Sequelize.TEXT,
        allowNull: true
      },
      ms_price: {
        type: Sequelize.DECIMAL(10, 2),
        allowNull: false
      },
      ms_is_available: {
        type: Sequelize.STRING(50),
        allowNull: false
      },
      ms_created_at: {
        type: Sequelize.DATE,
        allowNull: false,
        defaultValue: Sequelize.literal('CURRENT_TIMESTAMP')
      },
    });
  },

  down: async (queryInterface, Sequelize) => {
    await queryInterface.dropTable('menu_solo');
  }
};
