/**
 * BASE SERVICE CONFIGURATION
 * ==========================
 * Shared configuration for all Geniefy microservices.
 */

export const baseServiceConfig = {
  // Main backend connection
  mainBackendUrl: process.env.MAIN_BACKEND_URL || 'http://localhost:3000',

  // Database (shared with main backend)
  databaseUrl: process.env.DATABASE_URL,

  // Redis (shared)
  redisUrl: process.env.REDIS_URL || 'redis://localhost:6379',

  // JWT (shared secret with main backend)
  jwtSecret: process.env.AUTH_JWT_SECRET,

  // Service-specific ports
  ports: {
    gencrm: parseInt(process.env.GENCRM_PORT || '3010', 10),
    genchat: parseInt(process.env.GENCHAT_PORT || '3011', 10),
    genfin: parseInt(process.env.GENFIN_PORT || '3012', 10),
    genhr: parseInt(process.env.GENHR_PORT || '3013', 10),
    gendo: parseInt(process.env.GENDO_PORT || '3014', 10),
    genmarketing: parseInt(process.env.GENMARKETING_PORT || '3015', 10),
  },

  // API prefixes
  apiPrefix: '/api/v1',

  // CORS origins
  corsOrigins: [
    'http://localhost:3001', // Frontend dev
    'http://localhost:3000', // Main backend
    process.env.FRONTEND_URL,
  ].filter(Boolean) as string[],
};

export type ServiceName = keyof typeof baseServiceConfig.ports;
