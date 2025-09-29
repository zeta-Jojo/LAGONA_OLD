'use strict';

module.exports = {
  up: async (queryInterface, Sequelize) => {
    await queryInterface.createTable('hub_reload_history', {
      hrh_history_id: {
        type: Sequelize.INTEGER,
        autoIncrement: true,
        primaryKey: true,
        allowNull: false,
      },
      hrh_reload_id: {
        type: Sequelize.INTEGER,
        allowNull: false,
        references: {
          model: 'hub_station_reload',
          key: 'hsr_reload_id',
        },
        onUpdate: 'CASCADE',
        onDelete: 'CASCADE',
      },
      hrh_amount: {
        type: Sequelize.DECIMAL(10, 2),
        allowNull: true,
      },
      hrh_status: {
        type: Sequelize.STRING(255),
        allowNull: true,
      },
      hrh_create_date: {
        type: Sequelize.DATE,
        allowNull: false,
        defaultValue: Sequelize.literal('CURRENT_TIMESTAMP'),
      },
      hrh_create_by: {
        type: Sequelize.STRING(255),
        allowNull: true,
      },
    });
  },

  down: async (queryInterface, Sequelize) => {
    await queryInterface.dropTable('hub_reload_history');
  }
};
