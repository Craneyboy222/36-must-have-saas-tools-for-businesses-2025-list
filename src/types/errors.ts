/**
 * Error types
 */

/**
 * Represents a general application error.
 */
export interface AppError {
  code: string;
  message: string;
  detail?: string;
}

/**
 * Represents a validation error with specific fields.
 */
export interface ValidationError {
  field: string;
  message: string;
}