/**
 * API types
 */

/**
 * Represents the common API response structure.
 */
export interface ApiResponse<T> {
  data: T;
  message: string;
  success: boolean;
}

/**
 * Represents pagination information for paginated API responses.
 */
export interface Pagination {
  total: number;
  perPage: number;
  currentPage: number;
  totalPages: number;
}