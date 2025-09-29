// const { Sequelize } = require('sequelize');
// const Umzug = require('umzug');
// require('dotenv').config();
// const { DecrypterString } = require('../repository/crytography');

// (async () => {
//   try {
//     const sequelize = new Sequelize(
//       process.env._DATABASE_ADMIN,
//       process.env._USER_ADMIN,
//       DecrypterString(process.env._PASSWORD_ADMIN),
//       {
//         host: process.env._HOST_ADMIN,
//         dialect: 'mysql',
//       }
//     );

//     const migrator = new Umzug({
//       migrations: { glob: 'migrations/*.js' },
//       storage: 'sequelize',
//       storageOptions: {
//         sequelize: sequelize, 
//       },
//     });

//     const executedMigrations = await migrator.executed();
//     const pendingMigrations = await migrator.pending();

//     const allMigrations = [
//       ...executedMigrations.map((migration) => ({
//         Name: migration.file,
//         Status: 'up',
//       })),
//       ...pendingMigrations.map((migration) => ({
//         Name: migration.file,
//         Status: 'down',
//       })),
//     ];

//     console.table(allMigrations);

//     await sequelize.close();
//   } catch (error) {
//     console.error('Error fetching migration status:', error);
//   }
// })();



const mysql = require('mysql2/promise');
const { Sequelize } = require('sequelize');
const { Umzug, SequelizeStorage } = require('umzug');
require('dotenv').config();
const { DecrypterString } = require('../repository/crytography');

(async () => {
  const dbName = process.env._DATABASE_ADMIN;
  const dbUser = process.env._USER_ADMIN;
  const dbPass = DecrypterString(process.env._PASSWORD_ADMIN);
  const dbHost = process.env._HOST_ADMIN;

  try {
    const connection = await mysql.createConnection({
      host: dbHost,
      user: dbUser,
      password: dbPass,
    });

    await connection.query(`CREATE DATABASE IF NOT EXISTS \`${dbName}\`;`);
    console.log(`✅ Database '${dbName}' created.`);

    await connection.end();

    const sequelize = new Sequelize(dbName, dbUser, dbPass, {
      host: dbHost,
      dialect: 'mysql',
      logging: false,
    });

    const migrator = new Umzug({
      migrations: { glob: 'migrations/*.js' },
      context: sequelize.getQueryInterface(),
      storage: new SequelizeStorage({ sequelize }),
      logger: console,
    });

    const executedMigrations = await migrator.executed();
    const pendingMigrations = await migrator.pending();

    const allMigrations = [
      ...executedMigrations.map((migration) => ({
        Name: migration.name,
        Status: 'up',
      })),
      ...pendingMigrations.map((migration) => ({
        Name: migration.name,
        Status: 'down',
      })),
    ];

    console.table(allMigrations);
    await sequelize.close();
  } catch (error) {
    console.error('❌ Error fetching migration status:', error);
  }
})();
