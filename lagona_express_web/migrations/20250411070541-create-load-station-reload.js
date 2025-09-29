'use strict';

module.exports = {
  up: async (queryInterface, Sequelize) => {
    await queryInterface.createTable('load_station_reload', {
      lsr_reload_id: {
        type: Sequelize.INTEGER,
        autoIncrement: true,
        primaryKey: true,
        allowNull: false,
      },
      lsr_load_station_id: {
        type: Sequelize.INTEGER,
        allowNull: false,
        references: {
          model: 'master_load_station',
          key: 'mls_station_id',
        },
      },
      lsr_reference_code: {
        type: Sequelize.STRING(255),
        allowNull: true,
      },
      lsr_amount: {
        type: Sequelize.DECIMAL(10, 2),
        allowNull: true,
      },
      lsr_attachment: {
        type: Sequelize.TEXT('long'),
        allowNull: true,
      },
      lsr_reload_status: {
        type: Sequelize.STRING(255),
        allowNull: true,
      },
      lsr_create_date: {
        type: Sequelize.DATE,
        allowNull: false,
        defaultValue: Sequelize.literal('CURRENT_TIMESTAMP'),
      },
      lsr_date_response: {
        type: Sequelize.DATE,
        allowNull: true,
      },
    });
  },

  down: async (queryInterface, Sequelize) => {
    await queryInterface.dropTable('load_station_reload');
  }
};
