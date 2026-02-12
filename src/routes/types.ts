import type { RouteObject } from 'react-router-dom';

/**
 * Extended route config for consistent typing across route files
 */
export interface AppRouteObject extends Omit<RouteObject, 'children'> {
  children?: AppRouteObject[]
}
