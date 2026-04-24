import { NextRequest } from 'next/server';
import { seedDatabase } from '@/lib/db/seed';

/**
 * POST /api/seed — SOLO DESARROLLO
 */
export async function POST(_request: NextRequest) {
  if (process.env.NODE_ENV === 'production') {
    return Response.json({ error: 'Endpoint no disponible en producción' }, { status: 403 });
  }

  try {
    const result = await seedDatabase();
    return Response.json({
      message: result.message,
      stats: result.stats,
      usuarios: [
        { email: 'admin@test.com',     password: '1234', role: 'ADMIN' },
        { email: 'empleado@test.com',  password: '1234', role: 'EMPLOYEE' },
        { email: 'mayorista@test.com', password: '1234', role: 'WHOLESALE' },
        { email: 'minorista@test.com', password: '1234', role: 'RETAIL' },
      ],
    });
  } catch (error) {
    console.error('Error en seed:', error);
    return Response.json({ error: 'Error al inicializar base de datos' }, { status: 500 });
  }
}
