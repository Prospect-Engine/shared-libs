/**
 * SHARED PRISMA CLIENT
 * ====================
 * Re-exports the Prisma client from the main Ashborn backend.
 * All services use this shared client to access the unified database.
 */

// Import from main backend (ashborn)
export { PrismaClient } from '../ashborn/node_modules/@prisma/client';

// Re-export types
export type {
  User,
  Organization,
  OrganizationMember,
  Workspace,
  WorkspaceMember,
  Subscription,
} from '../ashborn/node_modules/@prisma/client';
