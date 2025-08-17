import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import { getUserById, getUserRoles } from '../database/users';

const authenticateUser = async (email: string, password: string) => {
  const user = await getUserById(email);
  if (!user) {
    throw new Error('User not found');
  }
  const isPasswordValid = await bcrypt.compare(password, user.passwordHash);
  if (!isPasswordValid) {
    throw new Error('Invalid password');
  }
  const roles = await getUserRoles(user.userId);
  const token = jwt.sign({ userId: user.userId, roles }, process.env.JWT_SECRET!, { expiresIn: '1h' });
  return token;
};

export { authenticateUser };