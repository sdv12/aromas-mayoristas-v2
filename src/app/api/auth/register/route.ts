import { NextRequest } from 'next/server';
import { z } from 'zod';
import { prisma } from '@/lib/prisma';
import { hashPassword } from '@/lib/auth/password';
import { generateToken } from '@/lib/auth/jwt';
import { sendEmail } from '@/lib/email/mailer';
import { welcomeEmail } from '@/lib/email/templates';

const registerSchema = z.object({
  name: z.string().min(2, { error: 'El nombre debe tener al menos 2 caracteres' }),
  email: z.email({ error: 'Email inválido' }),
  password: z.string().min(4, { error: 'La contraseña debe tener al menos 4 caracteres' }),
  phone: z.string().optional(),
  businessName: z.string().optional(),
  userType: z.enum(['RETAIL', 'WHOLESALE']).optional(),
});

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const parsed = registerSchema.safeParse(body);

    if (!parsed.success) {
      return Response.json(
        { error: parsed.error.issues[0].message },
        { status: 400 }
      );
    }

    const { name, email, password, phone, businessName, userType } = parsed.data;

    const existing = await prisma.user.findUnique({ where: { email } });
    if (existing) {
      return Response.json({ error: 'El email ya está registrado' }, { status: 409 });
    }

    const hashedPassword = await hashPassword(password);

    const user = await prisma.user.create({
      data: {
        name,
        email,
        password: hashedPassword,
        phone,
        businessName,
        role: userType ?? 'RETAIL',
      },
    });

    sendEmail({
      to: email,
      subject: '¡Bienvenido a Aromas Córdoba!',
      html: welcomeEmail(name, email),
    }).catch((err) => console.error('Error email bienvenida:', err));

    const token = generateToken({
      userId: user.id,
      email: user.email,
      role: user.role,
    });

    const { password: _, ...userWithoutPassword } = user;

    return Response.json({ user: userWithoutPassword, token }, { status: 201 });
  } catch (error) {
    console.error('Error en registro:', error);
    return Response.json({ error: 'Error interno del servidor' }, { status: 500 });
  }
}
