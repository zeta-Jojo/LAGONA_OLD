'use strict';

const { EncrypterString } = require('../routes/repository/crytography');
let password = 'admin';
const decryptPassword = EncrypterString(password);


module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.bulkInsert('admin_user', [
      {
        au_admin_id: 1,
        au_user_name: 'admin',
        au_password: decryptPassword,
        au_role: 'Admin',
        au_otp: null,
        au_otp_valid: null,
        au_forgotpass_token: null,
        au_forgotpass_exp: null,
        au_user_status: 'Active'
      }
    ], {});
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.bulkDelete('admin_user', null, {});
  }
};
