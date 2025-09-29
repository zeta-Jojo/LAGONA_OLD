'use strict';

module.exports = {
  up: async (queryInterface, Sequelize) => {
    await queryInterface.createTable('toggle_settings', {
      tst_id: {
        type: Sequelize.INTEGER,
        autoIncrement: true,
        primaryKey: true,
        allowNull: false,
      },
      tst_type: {
        type: Sequelize.TEXT,
        defaultValue: 0,
      },
      tst_status: {
        type: Sequelize.BOOLEAN,
        defaultValue: 0,
      },
      tst_update: {
        allowNull: false,
        type: Sequelize.DATE,
        defaultValue: Sequelize.fn('NOW'),
      },
      tst_create_date: {
        allowNull: false,
        type: Sequelize.DATE,
        defaultValue: Sequelize.fn('NOW'),
      },
    });
  },

  down: async (queryInterface, Sequelize) => {
    await queryInterface.dropTable('toggle_settings');
  },
};
