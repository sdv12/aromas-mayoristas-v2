import { NextRequest } from 'next/server';
import { prisma } from '@/lib/prisma';
import { authenticate, authorize, unauthorizedResponse, forbiddenResponse } from '@/lib/middleware/auth';
import { sendEmail } from '@/lib/email/mailer';
import { orderStatusChangeEmail } from '@/lib/email/templates';
import { canChangeStatus, ORDER_STATUSES } from '@/types/orderStatus';
import type { OrderStatus } from '@prisma/client';

/**
 * PUT /api/orders/[id]/status — solo ADMIN o EMPLOYEE
 */
export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const user = authenticate(request);
    if (!user) return unauthorizedResponse();
    if (!authorize(user, ['ADMIN', 'EMPLOYEE'])) {
      return forbiddenResponse('Solo administradores y empleados pueden cambiar el estado de pedidos');
    }

    const { id } = await params;
    const body = await request.json();
    const { status, notes } = body;

    const validStatuses: OrderStatus[] = ['pending', 'confirmed', 'shipped', 'delivered', 'cancelled'];
    if (!status || !validStatuses.includes(status)) {
      return Response.json({ error: 'Estado inválido' }, { status: 400 });
    }

    const order = await prisma.order.findUnique({
      where: { id },
      include: { items: { include: { product: true } } },
    });

    if (!order) {
      return Response.json({ error: 'Pedido no encontrado' }, { status: 404 });
    }

    if (!canChangeStatus(order.status as any, status)) {
      return Response.json(
        { error: `No se puede cambiar de ${order.status} a ${status}` },
        { status: 400 }
      );
    }

    const updatedOrder = await prisma.order.update({
      where: { id },
      data: { status },
    });

    // Email al cliente (no bloqueante)
    const userData = await prisma.user.findUnique({ where: { id: order.userId } });
    if (userData) {
      const enrichedItems = order.items.map((item) => ({
        name: item.product.name,
        quantity: item.quantity,
        price: item.price,
      }));

      sendEmail({
        to: userData.email,
        subject: `Actualización de Pedido #${order.id.slice(0, 8)} - ${ORDER_STATUSES[status as import('@/types/orderStatus').OrderStatus].label}`,
        html: orderStatusChangeEmail(
          userData.name, order.id, status, enrichedItems, order.total, notes
        ),
      }).catch((err) => console.error('Error email estado:', err));
    }

    return Response.json({ order: updatedOrder });
  } catch (error) {
    console.error('Error al actualizar estado:', error);
    return Response.json({ error: 'Error interno del servidor' }, { status: 500 });
  }
}
