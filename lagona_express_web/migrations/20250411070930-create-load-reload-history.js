'use strict';

module.exports = {
  up: async (queryInterface, Sequelize) => {
    await queryInterface.createTable('load_reload_history', {
      lrh_history_id: {
        type: Sequelize.INTEGER,
        autoIncrement: true,
        primaryKey: true,
        allowNull: false,
      },
      lrh_reload_id: {
        type: Sequelize.INTEGER,
        allowNull: false,
        references: {
          model: 'load_station_reload',
          key: 'lsr_reload_id',
        },
      },
      lrh_amount: {
        type: Sequelize.DECIMAL(10, 2),
        allowNull: true,
      },
      lrh_status: {
        type: Sequelize.STRING(255),
        allowNull: true,
      },
      lrh_create_date: {
        type: Sequelize.DATE,
        allowNull: false,
        defaultValue: Sequelize.literal('CURRENT_TIMESTAMP'),
      },
      lrh_create_by: {
        type: Sequelize.STRING(255),
        allowNull: true,
      },
    });
  },

  down: async (queryInterface, Sequelize) => {
    await queryInterface.dropTable('load_reload_history');
  }
};
