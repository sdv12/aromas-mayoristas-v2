import { NextRequest } from 'next/server';
import { z } from 'zod';
import { prisma } from '@/lib/prisma';
import { authenticate, authorize, unauthorizedResponse, forbiddenResponse } from '@/lib/middleware/auth';

const createProductSchema = z.object({
  name: z.string().min(1, { error: 'El nombre es requerido' }),
  description: z.string().optional(),
  retailPrice: z.number({ error: 'El precio minorista debe ser un número' }).positive(),
  wholesalePrice: z.number({ error: 'El precio mayorista debe ser un número' }).positive(),
  category: z.string().min(1, { error: 'La categoría es requerida' }),
  stock: z.number().int().min(0).optional().default(0),
  images: z.array(z.string()).optional().default([]),
});

/**
 * GET /api/products — público
 */
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const category = searchParams.get('category');

    const products = await prisma.product.findMany({
      where: category ? { category } : undefined,
      orderBy: { createdAt: 'desc' },
    });

    return Response.json({ products });
  } catch (error) {
    console.error('Error al obtener productos:', error);
    return Response.json({ error: 'Error interno del servidor' }, { status: 500 });
  }
}

/**
 * POST /api/products — solo ADMIN
 */
export async function POST(request: NextRequest) {
  try {
    const user = authenticate(request);
    if (!user) return unauthorizedResponse();
    if (!authorize(user, ['ADMIN'])) {
      return forbiddenResponse('Solo administradores pueden crear productos');
    }

    const body = await request.json();
    const parsed = createProductSchema.safeParse(body);

    if (!parsed.success) {
      return Response.json(
        { error: parsed.error.issues[0].message },
        { status: 400 }
      );
    }

    const product = await prisma.product.create({ data: parsed.data });

    return Response.json({ product }, { status: 201 });
  } catch (error) {
    console.error('Error al crear producto:', error);
    return Response.json({ error: 'Error interno del servidor' }, { status: 500 });
  }
}
