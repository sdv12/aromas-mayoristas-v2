import { prisma } from '@/lib/prisma';
import { hashPassword } from '@/lib/auth/password';
import { products as mockProducts } from '@/services/products.mock';

/**
 * Seed de la base de datos en Supabase via Prisma
 * Se ejecuta desde /api/seed (solo en desarrollo)
 */
export async function seedDatabase() {
  console.log('🌱 Iniciando seed...');

  try {
    // Limpiar tablas en orden (respetando foreign keys)
    await prisma.orderItem.deleteMany();
    await prisma.order.deleteMany();
    await prisma.product.deleteMany();
    await prisma.user.deleteMany();

    // ==========================================
    // USUARIOS (4 variantes para testear roles)
    // ==========================================
    const users = await Promise.all([
      prisma.user.create({
        data: {
          name: 'Admin Usuario',
          email: 'admin@test.com',
          password: await hashPassword('1234'),
          role: 'ADMIN',
          phone: '+54 9 351 123-4567',
        },
      }),
      prisma.user.create({
        data: {
          name: 'Empleado Test',
          email: 'empleado@test.com',
          password: await hashPassword('1234'),
          role: 'EMPLOYEE',
          phone: '+54 9 351 234-5678',
        },
      }),
      prisma.user.create({
        data: {
          name: 'Mayorista Test',
          email: 'mayorista@test.com',
          password: await hashPassword('1234'),
          role: 'WHOLESALE',
          phone: '+54 9 351 345-6789',
          businessName: 'Distribuidora Test S.A.',
        },
      }),
      prisma.user.create({
        data: {
          name: 'Minorista Test',
          email: 'minorista@test.com',
          password: await hashPassword('1234'),
          role: 'RETAIL',
          phone: '+54 9 351 456-7890',
        },
      }),
    ]);

    console.log(`✅ ${users.length} usuarios creados`);

    // ==========================================
    // PRODUCTOS (20 productos del mock)
    // ==========================================
    const products = await Promise.all(
      mockProducts.map((p) =>
        prisma.product.create({
          data: {
            name: p.name,
            description: p.description,
            retailPrice: p.retailPrice,
            wholesalePrice: p.wholesalePrice,
            category: p.category,
            stock: p.stock,
            images: p.images ?? (p.image ? [p.image] : []),
            featured: p.featured ?? false,
            discount: p.discount ?? null,
            isNew: p.isNew ?? false,
          },
        })
      )
    );

    console.log(`✅ ${products.length} productos creados`);

    // ==========================================
    // PEDIDOS DE PRUEBA (1 pedido por usuario)
    // ==========================================
    const wholesaleUser = users.find((u) => u.role === 'WHOLESALE')!;
    const retailUser = users.find((u) => u.role === 'RETAIL')!;

    await prisma.order.create({
      data: {
        userId: wholesaleUser.id,
        total: products[0].wholesalePrice * 3 + products[1].wholesalePrice * 2,
        status: 'confirmed',
        items: {
          create: [
            { productId: products[0].id, quantity: 3, price: products[0].wholesalePrice },
            { productId: products[1].id, quantity: 2, price: products[1].wholesalePrice },
          ],
        },
      },
    });

    await prisma.order.create({
      data: {
        userId: retailUser.id,
        total: products[2].retailPrice * 1,
        status: 'pending',
        items: {
          create: [
            { productId: products[2].id, quantity: 1, price: products[2].retailPrice },
          ],
        },
      },
    });

    console.log('✅ 2 pedidos de prueba creados');
    console.log('🎉 Seed completado!');

    return {
      success: true,
      message: 'Base de datos inicializada',
      stats: { users: users.length, products: products.length, orders: 2 },
    };
  } catch (error) {
    console.error('❌ Error en seed:', error);
    throw error;
  }
}
