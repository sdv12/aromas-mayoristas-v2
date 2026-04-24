import { NextRequest } from 'next/server';
import { extractToken, verifyToken, JWTPayload } from '@/lib/auth/jwt';

/**
 * Middleware de autenticación
 * Verifica que el usuario esté autenticado
 */

export function authenticate(request: NextRequest): JWTPayload | null {
  const authHeader = request.headers.get('authorization');
  const token = extractToken(authHeader);

  if (!token) {
    return null;
  }

  return verifyToken(token);
}

/**
 * Middleware de autorización por roles
 * Verifica que el usuario tenga el rol necesario
 */

export function authorize(user: JWTPayload | null, allowedRoles: string[]): boolean {
  if (!user) {
    return false;
  }

  return allowedRoles.includes(user.role);
}

/**
 * Helper para respuestas de error
 */

export function unauthorizedResponse(message: string = 'No autorizado') {
  return Response.json(
    { error: message },
    { status: 401 }
  );
}

export function forbiddenResponse(message: string = 'Acceso denegado') {
  return Response.json(
    { error: message },
    { status: 403 }
  );
}
