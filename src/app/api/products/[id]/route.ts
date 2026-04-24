import { NextRequest } from 'next/server';
import { prisma } from '@/lib/prisma';
import { authenticate, authorize, unauthorizedResponse, forbiddenResponse } from '@/lib/middleware/auth';

/**
 * GET /api/products/[id] — público
 */
export async function GET(
  _request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const product = await prisma.product.findUnique({ where: { id } });

    if (!product) {
      return Response.json({ error: 'Producto no encontrado' }, { status: 404 });
    }

    return Response.json({ product });
  } catch (error) {
    console.error('Error al obtener producto:', error);
    return Response.json({ error: 'Error interno del servidor' }, { status: 500 });
  }
}

/**
 * PUT /api/products/[id] — solo ADMIN
 */
export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const user = authenticate(request);
    if (!user) return unauthorizedResponse();
    if (!authorize(user, ['ADMIN'])) {
      return forbiddenResponse('Solo administradores pueden actualizar productos');
    }

    const { id } = await params;
    const body = await request.json();

    const existing = await prisma.product.findUnique({ where: { id } });
    if (!existing) {
      return Response.json({ error: 'Producto no encontrado' }, { status: 404 });
    }

    const product = await prisma.product.update({
      where: { id },
      data: {
        ...(body.name !== undefined && { name: body.name }),
        ...(body.description !== undefined && { description: body.description }),
        ...(body.retailPrice !== undefined && { retailPrice: Number(body.retailPrice) }),
        ...(body.wholesalePrice !== undefined && { wholesalePrice: Number(body.wholesalePrice) }),
        ...(body.category !== undefined && { category: body.category }),
        ...(body.stock !== undefined && { stock: Number(body.stock) }),
        ...(body.images !== undefined && { images: body.images }),
      },
    });

    return Response.json({ product });
  } catch (error) {
    console.error('Error al actualizar producto:', error);
    return Response.json({ error: 'Error interno del servidor' }, { status: 500 });
  }
}

/**
 * DELETE /api/products/[id] — solo ADMIN
 */
export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const user = authenticate(request);
    if (!user) return unauthorizedResponse();
    if (!authorize(user, ['ADMIN'])) {
      return forbiddenResponse('Solo administradores pueden eliminar productos');
    }

    const { id } = await params;

    const existing = await prisma.product.findUnique({ where: { id } });
    if (!existing) {
      return Response.json({ error: 'Producto no encontrado' }, { status: 404 });
    }

    await prisma.product.delete({ where: { id } });

    return Response.json({ message: 'Producto eliminado exitosamente' });
  } catch (error) {
    console.error('Error al eliminar producto:', error);
    return Response.json({ error: 'Error interno del servidor' }, { status: 500 });
  }
}
