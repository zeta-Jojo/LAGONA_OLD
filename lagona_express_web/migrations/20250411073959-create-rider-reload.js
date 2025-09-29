'use strict';

module.exports = {
  up: async (queryInterface, Sequelize) => {
    await queryInterface.createTable('rider_reload', {
      rr_reload_id: {
        type: Sequelize.INTEGER,
        primaryKey: true,
        autoIncrement: true,
        allowNull: false
      },
      rr_rider_id: {
        type: Sequelize.INTEGER,
        references: {
          model: 'master_rider',
          key: 'mr_rider_id'
        },
        allowNull: false
      },
      rr_load_station_id: {
        type: Sequelize.INTEGER,
        references: {
          model: 'master_load_station',
          key: 'mls_station_id'
        },
        allowNull: false
      },
      rr_amount: {
        type: Sequelize.DECIMAL(10, 2),
        allowNull: false
      },
      rr_attachment: {
        type: Sequelize.TEXT('long'),
        allowNull: true
      },
      rr_create_date: {
        type: Sequelize.DATE,
        allowNull: false,
        defaultValue: Sequelize.literal('CURRENT_TIMESTAMP')
      },
      rr_date_response: {
        type: Sequelize.DATE,
        allowNull: true
      },
      rr_reload_status: {
        type: Sequelize.STRING(50),
        allowNull: true
      }
    });
  },

  down: async (queryInterface, Sequelize) => {
    await queryInterface.dropTable('rider_reload');
  }
};
