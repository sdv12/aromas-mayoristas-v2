import { NextRequest, NextResponse } from 'next/server';
import { extractToken, verifyToken } from '@/lib/auth/jwt';

// Rutas que requieren estar autenticado
const PROTECTED_ROUTES = ['/mis-pedidos', '/dashboard'];

// Rutas que solo puede ver un ADMIN
const ADMIN_ROUTES = ['/dashboard'];

// Rutas solo para usuarios NO autenticados (si ya estás logueado, redirigir)
const AUTH_ROUTES = ['/login', '/registro'];

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  const authHeader = request.headers.get('authorization');
  const cookieToken = request.cookies.get('auth_token')?.value;
  const token = cookieToken ?? extractToken(authHeader);
  const user = token ? verifyToken(token) : null;

  // Redirigir a /login si intenta acceder a ruta protegida sin sesión
  const isProtected = PROTECTED_ROUTES.some((route) =>
    pathname.startsWith(route)
  );
  if (isProtected && !user) {
    const loginUrl = new URL('/login', request.url);
    loginUrl.searchParams.set('redirect', pathname);
    return NextResponse.redirect(loginUrl);
  }

  // Redirigir a home si intenta acceder a /dashboard sin ser ADMIN
  const isAdmin = ADMIN_ROUTES.some((route) => pathname.startsWith(route));
  if (isAdmin && user?.role !== 'ADMIN') {
    return NextResponse.redirect(new URL('/', request.url));
  }

  // Redirigir a home si ya está logueado e intenta ir a /login o /registro
  const isAuthRoute = AUTH_ROUTES.some((route) => pathname.startsWith(route));
  if (isAuthRoute && user) {
    return NextResponse.redirect(new URL('/', request.url));
  }

  return NextResponse.next();
}
