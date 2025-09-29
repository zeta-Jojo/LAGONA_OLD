'use strict';

module.exports = {
  up: async (queryInterface, Sequelize) => {
    await queryInterface.createTable('master_product', {
      mp_product_id: {
        type: Sequelize.INTEGER,
        primaryKey: true,
        autoIncrement: true,
        allowNull: false
      },
      mp_merchant_id: {
        type: Sequelize.INTEGER,
        references: {
          model: 'master_merchant',
          key: 'mm_merchant_id'
        },
        allowNull: true
      },
      mp_name: {
        type: Sequelize.STRING(255),
        allowNull: true
      },
      mp_description: {
        type: Sequelize.TEXT('long'),
        allowNull: true
      },
      mp_price: {
        type: Sequelize.DECIMAL(10, 2),
        allowNull: true
      },
      mp_meal_type: {
        type: Sequelize.STRING(255),
        allowNull: true
      },
      mp_status: {
        type: Sequelize.STRING(255),
        allowNull: true
      },
      mp_create_date: {
        type: Sequelize.DATE,
        allowNull: true
      },
      mp_create_by: {
        type: Sequelize.STRING(255),
        allowNull: true
      },
      mp_product_image: {
        type: Sequelize.TEXT('long'),
        allowNull: true
      },
      mp_category: {
        type: Sequelize.STRING(255),
        allowNull: true
      },
    });
  },

  down: async (queryInterface, Sequelize) => {
    await queryInterface.dropTable('master_product');
  }
};
