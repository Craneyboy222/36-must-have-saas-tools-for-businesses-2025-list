/**
 * Validation types
 */

/**
 * Represents the result of a validation operation.
 */
export interface ValidationResult {
  isValid: boolean;
  errors: string[];
}

/**
 * Function type for validating data.
 */
export type Validator<T> = (data: T) => ValidationResult;