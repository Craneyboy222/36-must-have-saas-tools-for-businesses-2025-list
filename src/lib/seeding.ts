import { seedUsers, seedProjects } from '../utils/seeding';

export const seedDatabase = async () => {
  try {
    await seedUsers();
    await seedProjects();
    console.log('Database seeded successfully');
  } catch (err) {
    console.error('Database seeding failed', err);
    throw err;
  }
};
