/**
 * SHARED AUTH MIDDLEWARE
 * ======================
 * Authentication middleware used by all Geniefy services.
 * Validates JWT tokens against the main backend's auth service.
 */

import { Injectable, NestMiddleware, UnauthorizedException } from '@nestjs/common';
import { Request, Response, NextFunction } from 'express';
import * as jwt from 'jsonwebtoken';

export interface JwtPayload {
  sub: string; // User ID
  email: string;
  tenant_id: string; // Organization ID
  team_id: string; // Workspace ID
  iat: number;
  exp: number;
}

export interface AuthenticatedRequest extends Request {
  user: JwtPayload;
  userId: string;
  organizationId: string;
  workspaceId: string;
}

@Injectable()
export class AuthMiddleware implements NestMiddleware {
  use(req: Request, res: Response, next: NextFunction) {
    // Get token from cookie or Authorization header
    const token = this.extractToken(req);

    if (!token) {
      throw new UnauthorizedException('No authentication token provided');
    }

    try {
      // Verify JWT - uses shared secret from main backend
      const payload = jwt.verify(
        token,
        process.env.AUTH_JWT_SECRET || '',
      ) as JwtPayload;

      // Attach user info to request
      (req as AuthenticatedRequest).user = payload;
      (req as AuthenticatedRequest).userId = payload.sub;
      (req as AuthenticatedRequest).organizationId = payload.tenant_id;
      (req as AuthenticatedRequest).workspaceId = payload.team_id;

      next();
    } catch (error) {
      throw new UnauthorizedException('Invalid or expired token');
    }
  }

  private extractToken(req: Request): string | null {
    // Check Authorization header first
    const authHeader = req.headers.authorization;
    if (authHeader?.startsWith('Bearer ')) {
      return authHeader.substring(7);
    }

    // Check cookies
    const cookies = req.cookies;
    if (cookies?.access_token) {
      return cookies.access_token;
    }

    return null;
  }
}
