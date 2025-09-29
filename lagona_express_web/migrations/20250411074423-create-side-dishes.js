'use strict';

module.exports = {
  up: async (queryInterface, Sequelize) => {
    await queryInterface.createTable('side_dishes', {
      sd_sides_id: {
        type: Sequelize.INTEGER,
        primaryKey: true,
        autoIncrement: true,
        allowNull: false
      },
      sd_name: {
        type: Sequelize.STRING(255),
        allowNull: false
      },
      sd_price: {
        type: Sequelize.DECIMAL(10, 2),
        allowNull: false
      },
      sd_status: {
        type: Sequelize.STRING(50),
        allowNull: true
      },
      sd_create_by: {
        type: Sequelize.STRING(255),
        allowNull: true
      },
      sd_create_date: {
        type: Sequelize.DATE,
        allowNull: false,
        defaultValue: Sequelize.literal('CURRENT_TIMESTAMP')
      },
    });
  },

  down: async (queryInterface, Sequelize) => {
    await queryInterface.dropTable('side_dishes');
  }
};
