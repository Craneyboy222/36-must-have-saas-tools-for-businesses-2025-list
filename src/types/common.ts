/**
 * Common types
 */

/**
 * Represents a generic key-value pair.
 */
export interface KeyValue<T> {
  key: string;
  value: T;
}

/**
 * Represents a date range with a start and end date.
 */
export interface DateRange {
  start: Date;
  end: Date;
}