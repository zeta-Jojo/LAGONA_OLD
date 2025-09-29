'use strict';

module.exports = {
  up: async (queryInterface, Sequelize) => {
    await queryInterface.bulkInsert('apks', [
      {
        apk_name: 'Customer App',
        apk_type: 'staging',
        apk_link: 'https://example.com/customer-app.apk',
        update_date: new Date(),
        createdAt: new Date(),
      },
      {
        apk_name: 'Merchant App',
        apk_type: 'staging',
        apk_link: 'https://example.com/admin-app.apk',
        update_date: new Date(),
        createdAt: new Date(),
      },
      {
        apk_name: 'Rider App',
        apk_type: 'staging',
        apk_link: 'https://example.com/admin-app.apk',
        update_date: new Date(),
        createdAt: new Date(),
      },
      {
        apk_name: 'Customer App',
        apk_type: 'production',
        apk_link: 'https://example.com/customer-app.apk',
        update_date: new Date(),
        createdAt: new Date(),
      },
      {
        apk_name: 'Merchant App',
        apk_type: 'production',
        apk_link: 'https://example.com/admin-app.apk',
        update_date: new Date(),
        createdAt: new Date(),
      },
      {
        apk_name: 'Rider App',
        apk_type: 'production',
        apk_link: 'https://example.com/admin-app.apk',
        update_date: new Date(),
        createdAt: new Date(),
      }
    ], {});
  },

  down: async (queryInterface, Sequelize) => {
    await queryInterface.bulkDelete('apks', null, {});
  }
};
