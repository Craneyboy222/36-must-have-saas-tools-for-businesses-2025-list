/* User seed data */
import { PrismaClient } from '@prisma/client';
const prisma = new PrismaClient();
async function seedUsers() {
  await prisma.user.createMany({
    data: [
      { Name: 'Alice', Email: 'alice@example.com', PasswordHash: 'hashedpassword1' },
      { Name: 'Bob', Email: 'bob@example.com', PasswordHash: 'hashedpassword2' }
    ]
  });
}
seedUsers()
  .catch(e => console.error(e))
  .finally(async () => { await prisma.$disconnect(); });