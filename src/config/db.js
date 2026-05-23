import { Sequelize } from 'sequelize';
import dotenv from 'dotenv';

dotenv.config();

// const sequelize = new Sequelize(process.env.DATABASE_URL, {
//   dialect: 'postgres',
//   protocol: 'postgres',
//   logging: false,
//   dialectOptions: {
//     ssl: {
//       require: true,
//       rejectUnauthorized: false
//     }
//   }
// });

const sequelize = new Sequelize(
  process.env.LOCAL_DB_NAME,      // Database name
  process.env.LOCAL_DB_USER,      // Database username
  process.env.LOCAL_DB_PASSWORD,  // Database password
  {
    host: process.env.LOCAL_DB_HOST || 'localhost',
    port: process.env.LOCAL_DB_PORT || 5432,
    dialect: 'postgres',
    logging: false,
  }
);


export default sequelize;
