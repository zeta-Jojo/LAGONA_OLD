'use strict';

module.exports = {
  up: async (queryInterface, Sequelize) => {
    await queryInterface.createTable('rider_reload_history', {
      rrh_history_id: {
        type: Sequelize.INTEGER,
        primaryKey: true,
        autoIncrement: true,
        allowNull: false
      },
      rrh_rider_id: {
        type: Sequelize.INTEGER,
        references: {
          model: 'master_rider',
          key: 'mr_rider_id'
        },
        allowNull: false
      },
      rrh_load_station_id: {
        type: Sequelize.INTEGER,
        references: {
          model: 'master_load_station',
          key: 'mls_station_id'
        },
        allowNull: false
      },
      rrh_amount: {
        type: Sequelize.DECIMAL(10, 2),
        allowNull: false
      },
      rrh_attachment: {
        type: Sequelize.TEXT('long'),
        allowNull: true
      },
      rrh_create_date: {
        type: Sequelize.DATE,
        allowNull: false,
        defaultValue: Sequelize.literal('CURRENT_TIMESTAMP')
      },
      rrh_date_response: {
        type: Sequelize.DATE,
        allowNull: true
      },
      rrh_reload_type: {
        type: Sequelize.STRING(50),
        allowNull: true
      },
      rrh_status: {
        type: Sequelize.STRING(50),
        allowNull: true
      },
      rrh_reload_reference_id: {
        type: Sequelize.INTEGER,
        allowNull: true,
        references: {
          model: 'rider_reload',
          key: 'rr_reload_id'
        }
      },
    });
  },

  down: async (queryInterface, Sequelize) => {
    await queryInterface.dropTable('rider_reload_history');
  }
};
