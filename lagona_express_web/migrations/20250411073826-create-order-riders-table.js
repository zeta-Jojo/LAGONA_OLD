'use strict';

module.exports = {
  up: async (queryInterface, Sequelize) => {
    await queryInterface.createTable('order_riders_table', {
      ort_details_rider_id: {
        type: Sequelize.INTEGER,
        primaryKey: true,
        autoIncrement: true,
        allowNull: false
      },
      ort_order_id: {
        type: Sequelize.INTEGER,
        references: {
          model: 'master_order',
          key: 'mo_order_id'
        },
        allowNull: false
      },
      ort_rider_id: {
        type: Sequelize.INTEGER,
        references: {
          model: 'master_rider',
          key: 'mr_rider_id'
        },
        allowNull: false
      },
      ort_take_order_time: {
        type: Sequelize.DATE,
        allowNull: true
      },
      ort_take_order_out: {
        type: Sequelize.DATE,
        allowNull: true
      },
      ort_status: {
        type: Sequelize.STRING(50),
        allowNull: true
      },
      ort_accept_date: {
        type: Sequelize.DATE,
        allowNull: true
      },
      ort_pick_up_time: {
        type: Sequelize.TIME,
        allowNull: true
      },
      ort_pickup_image: {
        type: Sequelize.TEXT('long'),
        allowNull: true
      },
      ort_drop_off_time: {
        type: Sequelize.TIME,
        allowNull: true
      },
      ort_drop_off_image: {
        type: Sequelize.TEXT('long'),
        allowNull: true
      },
      ort_order_complete: {
        type: Sequelize.DATE,
        allowNull: true
      },
      ort_distance: {
        type: Sequelize.STRING(50),
        allowNull: true
      },
      ort_del_fee: {
        type: Sequelize.DECIMAL(10, 2),
        allowNull: true
      },
      ort_estimated_time: {
        type: Sequelize.STRING(255),
        allowNull: true
      }
    });
  },

  down: async (queryInterface, Sequelize) => {
    await queryInterface.dropTable('order_riders_table');
  }
};
