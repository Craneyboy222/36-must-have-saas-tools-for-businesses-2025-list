import { Sequelize } from 'sequelize';
import { DATABASE_URL } from './env';

const sequelize = new Sequelize(DATABASE_URL, {
  dialect: 'postgres',
  logging: false
});

export default sequelize;