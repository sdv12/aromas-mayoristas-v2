import * as nodemailer from 'nodemailer';

/**
 * Configuración de Nodemailer
 * Usa Gmail SMTP (gratis hasta 500 emails/día)
 * 
 * IMPORTANTE: Configurar en .env.local:
 * EMAIL_USER=tu-email@gmail.com
 * EMAIL_PASSWORD=tu-app-password (no tu contraseña normal)
 * 
 * Para obtener App Password:
 * 1. Ve a https://myaccount.google.com/security
 * 2. Activa "Verificación en 2 pasos"
 * 3. Ve a "Contraseñas de aplicaciones"
 * 4. Genera una para "Correo"
 */

function createTransporter() {
  return nodemailer.createTransport({
    service: 'gmail',
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASSWORD,
    },
  });
}

export interface EmailOptions {
  to: string;
  subject: string;
  html: string;
  text?: string;
}

export async function sendEmail(options: EmailOptions): Promise<boolean> {
  try {
    // Verificar configuración
    if (!process.env.EMAIL_USER || !process.env.EMAIL_PASSWORD) {
      console.warn('⚠️ Email no configurado. Configurar EMAIL_USER y EMAIL_PASSWORD en .env.local');
      return false;
    }

    const transporter = createTransporter();

    await transporter.sendMail({
      from: `"Aromas Córdoba" <${process.env.EMAIL_USER}>`,
      to: options.to,
      subject: options.subject,
      html: options.html,
      text: options.text || options.html.replace(/<[^>]*>/g, ''), // Fallback a texto plano
    });

    console.log(`✅ Email enviado a ${options.to}`);
    return true;
  } catch (error) {
    console.error('❌ Error al enviar email:', error);
    return false;
  }
}

// Verificar conexión (opcional, para debugging)
export async function verifyEmailConnection(): Promise<boolean> {
  try {
    const transporter = createTransporter();
    await transporter.verify();
    console.log('✅ Conexión de email verificada');
    return true;
  } catch (error) {
    console.error('❌ Error en conexión de email:', error);
    return false;
  }
}
