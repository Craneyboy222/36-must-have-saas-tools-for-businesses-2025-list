import prisma from '../lib/database';

export const createUser = async (name: string, email: string, passwordHash: string) => {
  return await prisma.user.create({
    data: {
      Name: name,
      Email: email,
      PasswordHash: passwordHash,
    },
  });
};

export const getUserById = async (userId: number) => {
  return await prisma.user.findUnique({
    where: { UserID: userId },
  });
};

export const getUserByEmail = async (email: string) => {
  return await prisma.user.findUnique({
    where: { Email: email },
  });
};