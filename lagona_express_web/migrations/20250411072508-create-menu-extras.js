'use strict';

module.exports = {
  up: async (queryInterface, Sequelize) => {
    await queryInterface.createTable('menu_extras', {
      me_extra_id: {
        type: Sequelize.INTEGER,
        primaryKey: true,
        autoIncrement: true,
        allowNull: false
      },
      me_merchant_id: {
        type: Sequelize.INTEGER,
        references: {
          model: 'master_merchant',
          key: 'mm_merchant_id'
        },
        allowNull: false
      },
      me_extra_image: {
        type: Sequelize.TEXT('long'),
        allowNull: true
      },
      me_extra_name: {
        type: Sequelize.STRING(255),
        allowNull: false
      },
      me_description: {
        type: Sequelize.STRING(255),
        allowNull: true
      },
      me_extra_price: {
        type: Sequelize.DECIMAL(10, 2),
        allowNull: false
      },
      me_is_available: {
        type: Sequelize.TEXT('long'),
        allowNull: false
      },
      me_created_at: {
        type: Sequelize.DATE,
        allowNull: false,
        defaultValue: Sequelize.literal('CURRENT_TIMESTAMP')
      },
    });
  },

  down: async (queryInterface, Sequelize) => {
    await queryInterface.dropTable('menu_extras');
  }
};
