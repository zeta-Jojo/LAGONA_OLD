'use strict';

module.exports = {
  up: async (queryInterface, Sequelize) => {
    await queryInterface.createTable('apks', {
      apk_id: {
        type: Sequelize.INTEGER,
        primaryKey: true,
        autoIncrement: true,
        allowNull: false,
      },
      apk_name: {
        type: Sequelize.STRING,
        allowNull: false,
      },
      apk_type: {
        type: Sequelize.STRING,
        allowNull: false,
      },
      apk_link: {
        type: Sequelize.TEXT('long'),
        allowNull: false,
      },
      update_date: {
        type: Sequelize.DATE,
        allowNull: true,
      },
      createdAt: {
        type: Sequelize.DATE,
        allowNull: false,
        defaultValue: Sequelize.literal('CURRENT_TIMESTAMP')
      },
    });
  },

  down: async (queryInterface, Sequelize) => {
    await queryInterface.dropTable('apks');
  },
};
