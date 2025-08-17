import sequelize from './database';

const seedDatabase = async () => {
  // Define your seeding logic here
  console.log('Seeding database...');
  // Example: await sequelize.models.User.bulkCreate([{ name: 'John Doe', email: 'john@example.com', passwordHash: '...' }]);
};

export default seedDatabase;