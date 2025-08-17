/**
 * User types
 */

/**
 * Represents a user in the application.
 */
export interface User {
  userID: number;
  name: string;
  email: string;
  passwordHash: string;
}

/**
 * Represents the data required to create a new user.
 */
export interface NewUser {
  name: string;
  email: string;
  password: string;
}

/**
 * Represents the data required to update a user.
 */
export interface UpdateUser {
  name?: string;
  email?: string;
  password?: string;
}