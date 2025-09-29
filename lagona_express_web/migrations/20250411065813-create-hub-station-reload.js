'use strict';

module.exports = {
  up: async (queryInterface, Sequelize) => {
    await queryInterface.createTable('hub_station_reload', {
      hsr_reload_id: {
        type: Sequelize.INTEGER,
        autoIncrement: true,
        primaryKey: true,
        allowNull: false,
      },
      hsr_hub_station_id: {
        type: Sequelize.INTEGER,
        allowNull: false,
        references: {
          model: 'master_hub_station',
          key: 'msh_hub_id',
        },
      },
      hsr_reference_code: {
        type: Sequelize.STRING(255),
        allowNull: true,
      },
      hsr_amount: {
        type: Sequelize.DECIMAL(10, 2),
        allowNull: true,
      },
      hsr_attachment: {
        type: Sequelize.TEXT('long'),
        allowNull: true,
      },
      hsr_reload_status: {
        type: Sequelize.STRING(255),
        allowNull: true,
      },
      hsr_create_date: {
        type: Sequelize.DATE,
        allowNull: false,
        defaultValue: Sequelize.literal('CURRENT_TIMESTAMP'),
      },
      hsr_date_response: {
        type: Sequelize.DATE,
        allowNull: true,
      },
    });
  },

  down: async (queryInterface, Sequelize) => {
    await queryInterface.dropTable('hub_station_reload');
  }
};
