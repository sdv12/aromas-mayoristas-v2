// next-auth fue reemplazado por autenticación JWT propia.
// Este endpoint ya no se usa — se mantiene el archivo para evitar errores 404 en rutas legacy.
import { NextRequest } from 'next/server';

export async function GET(_request: NextRequest) {
  return Response.json({ error: 'Endpoint no disponible' }, { status: 404 });
}

export async function POST(_request: NextRequest) {
  return Response.json({ error: 'Endpoint no disponible' }, { status: 404 });
}
