/**
 * Type Definitions - Institution Portal
 */

/**
 * Institution user roles
 * Defines the role-based access control model
 */
export enum InstitutionUserRole {
  ADMIN = 'ADMIN',
  MANAGER = 'MANAGER',
  VIEWER = 'VIEWER',
}

/**
 * Authenticated user context
 */
export interface AuthenticatedUser {
  username: string;
  email: string;
  attributes?: Record<string, string>;
}

/**
 * Alias matching AuthUser convention across auth modules
 */
export type AuthUser = AuthenticatedUser;

/**
 * API Error response
 */
export interface ApiErrorResponse {
  status: number;
  statusText: string;
  message: string;
}

/**
 * Pagination metadata
 */
export interface PaginationMeta {
  page: number;
  pageSize: number;
  totalItems: number;
  totalPages: number;
}

/**
 * API Response wrapper
 */
export interface ApiResponse<T> {
  data: T;
  meta?: PaginationMeta;
  timestamp: string;
}
