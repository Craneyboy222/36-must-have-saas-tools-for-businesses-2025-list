/**
 * Authentication types
 */

/**
 * Represents the data required for user authentication.
 */
export interface AuthCredentials {
  email: string;
  password: string;
}

/**
 * Represents the authentication token returned after a successful login.
 */
export interface AuthToken {
  token: string;
  expiresIn: number;
}

/**
 * Represents the OAuth 2.0 token response.
 */
export interface OAuthToken {
  accessToken: string;
  refreshToken: string;
  expiresIn: number;
}