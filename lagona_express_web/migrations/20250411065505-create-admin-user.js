'use strict';

module.exports = {
  up: async (queryInterface, Sequelize) => {
    await queryInterface.createTable('admin_user', {
      au_user_id: {
        type: Sequelize.INTEGER,
        primaryKey: true,
        autoIncrement: true,
        allowNull: false,
      },
      au_admin_id: {
        type: Sequelize.INTEGER,
        allowNull: true,
        references: {
          model: 'master_admin',
          key: 'ma_admin_id',
        },
      },
      au_user_name: {
        type: Sequelize.STRING(255),
        allowNull: false,
      },
      au_password: {
        type: Sequelize.STRING(255),
        allowNull: false,
      },
      au_role: {
        type: Sequelize.STRING(50),
        allowNull: false,
      },
      au_otp: {
        type: Sequelize.TEXT('long'),
        allowNull: true,
      },
      au_otp_valid: {
        type: Sequelize.DATE,
        allowNull: true,
      },
      au_forgotpass_token: {
        type: Sequelize.TEXT('long'),
        allowNull: true,
      },
      au_forgotpass_exp: {
        type: Sequelize.DATE,
        allowNull: true,
      },
      au_user_status: {
        type: Sequelize.STRING(255),
        allowNull: false,
      },
    });
  },

  down: async (queryInterface, Sequelize) => {
    await queryInterface.dropTable('admin_user');
  }
};
