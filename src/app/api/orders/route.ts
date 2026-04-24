import { NextRequest } from 'next/server';
import { prisma } from '@/lib/prisma';
import { authenticate, authorize, unauthorizedResponse } from '@/lib/middleware/auth';
import { sendEmail } from '@/lib/email/mailer';
import { orderConfirmationEmail, newOrderNotificationEmail } from '@/lib/email/templates';

/**
 * GET /api/orders
 * Usuario normal: solo sus pedidos | ADMIN/EMPLOYEE: todos
 */
export async function GET(request: NextRequest) {
  try {
    const user = authenticate(request);
    if (!user) return unauthorizedResponse();

    const isStaff = authorize(user, ['ADMIN', 'EMPLOYEE']);

    const orders = await prisma.order.findMany({
      where: isStaff ? undefined : { userId: user.userId },
      include: {
        user: {
          select: { id: true, name: true, email: true, role: true },
        },
        items: {
          include: { product: true },
        },
      },
      orderBy: { createdAt: 'desc' },
    });

    return Response.json({ orders });
  } catch (error) {
    console.error('Error al obtener pedidos:', error);
    return Response.json({ error: 'Error interno del servidor' }, { status: 500 });
  }
}

/**
 * POST /api/orders — requiere autenticación
 */
export async function POST(request: NextRequest) {
  try {
    const user = authenticate(request);
    if (!user) return unauthorizedResponse();

    const body = await request.json();
    const { items, total } = body;

    if (!items || !Array.isArray(items) || items.length === 0) {
      return Response.json(
        { error: 'El pedido debe contener al menos un producto' },
        { status: 400 }
      );
    }

    // Validar stock y armar items enriquecidos para el email
    const enrichedItems: { name: string; quantity: number; price: number }[] = [];

    for (const item of items) {
      const product = await prisma.product.findUnique({ where: { id: item.productId } });

      if (!product) {
        return Response.json(
          { error: `Producto ${item.productId} no encontrado` },
          { status: 404 }
        );
      }
      if (product.stock < item.quantity) {
        return Response.json(
          { error: `Stock insuficiente para ${product.name}. Disponible: ${product.stock}` },
          { status: 400 }
        );
      }

      enrichedItems.push({ name: product.name, quantity: item.quantity, price: item.price });
    }

    // Crear pedido con items en una sola transacción
    const order = await prisma.$transaction(async (tx) => {
      // Decrementar stock
      for (const item of items) {
        await tx.product.update({
          where: { id: item.productId },
          data: { stock: { decrement: item.quantity } },
        });
      }

      // Crear pedido e items
      return tx.order.create({
        data: {
          userId: user.userId,
          total: Number(total),
          status: 'pending',
          items: {
            create: items.map((item: { productId: string; quantity: number; price: number }) => ({
              productId: item.productId,
              quantity: item.quantity,
              price: item.price,
            })),
          },
        },
        include: { items: true },
      });
    });

    // Emails (no bloqueantes)
    const userData = await prisma.user.findUnique({ where: { id: user.userId } });
    if (userData) {
      sendEmail({
        to: userData.email,
        subject: '¡Pedido Confirmado! - Aromas Córdoba',
        html: orderConfirmationEmail(userData.name, order.id, enrichedItems, total),
      }).catch((err) => console.error('Error email confirmación:', err));

      const vendorEmail = process.env.EMAIL_USER;
      if (vendorEmail) {
        sendEmail({
          to: vendorEmail,
          subject: `Nuevo Pedido de ${userData.name}`,
          html: newOrderNotificationEmail(
            userData.name, userData.email, order.id, enrichedItems, total, userData.role
          ),
        }).catch((err) => console.error('Error email vendedor:', err));
      }
    }

    return Response.json({ order }, { status: 201 });
  } catch (error) {
    console.error('Error al crear pedido:', error);
    return Response.json({ error: 'Error interno del servidor' }, { status: 500 });
  }
}
