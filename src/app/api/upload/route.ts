import { NextRequest, NextResponse } from 'next/server';
import { supabaseAdmin, PRODUCTS_BUCKET } from '@/lib/supabase';
import { authenticate, authorize, unauthorizedResponse, forbiddenResponse } from '@/lib/middleware/auth';

/**
 * POST /api/upload — solo ADMIN y EMPLOYEE
 * Sube imágenes de productos a Supabase Storage
 */
export async function POST(request: NextRequest) {
  const user = authenticate(request);
  if (!user) return unauthorizedResponse();
  if (!authorize(user, ['ADMIN', 'EMPLOYEE'])) {
    return forbiddenResponse('Solo administradores y empleados pueden subir imágenes');
  }

  try {
    const formData = await request.formData();
    const file = formData.get('file') as File;

    if (!file) {
      return NextResponse.json({ error: 'No se proporcionó ningún archivo' }, { status: 400 });
    }

    const allowedTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/webp'];
    if (!allowedTypes.includes(file.type)) {
      return NextResponse.json(
        { error: 'Tipo de archivo no permitido. Solo JPG, PNG y WebP' },
        { status: 400 }
      );
    }

    const maxSize = 5 * 1024 * 1024; // 5MB
    if (file.size > maxSize) {
      return NextResponse.json(
        { error: 'El archivo es demasiado grande. Máximo 5MB' },
        { status: 400 }
      );
    }

    // Generar nombre único
    const timestamp = Date.now();
    const random = Math.random().toString(36).substring(2, 8);
    const ext = file.name.split('.').pop();
    const fileName = `product-${timestamp}-${random}.${ext}`;

    // Subir a Supabase Storage
    const bytes = await file.arrayBuffer();
    const { error } = await supabaseAdmin.storage
      .from(PRODUCTS_BUCKET)
      .upload(fileName, bytes, { contentType: file.type, upsert: false });

    if (error) {
      console.error('Error Supabase Storage:', error);
      return NextResponse.json({ error: 'Error al subir la imagen' }, { status: 500 });
    }

    // Obtener URL pública
    const { data: { publicUrl } } = supabaseAdmin.storage
      .from(PRODUCTS_BUCKET)
      .getPublicUrl(fileName);

    return NextResponse.json({ success: true, url: publicUrl, fileName });
  } catch (error) {
    console.error('Error al subir imagen:', error);
    return NextResponse.json({ error: 'Error al subir la imagen' }, { status: 500 });
  }
}

export async function GET() {
  return NextResponse.json({
    endpoint: '/api/upload',
    method: 'POST',
    maxSize: '5MB',
    allowedTypes: ['image/jpeg', 'image/jpg', 'image/png', 'image/webp'],
  });
}
