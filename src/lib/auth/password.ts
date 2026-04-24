import bcrypt from 'bcryptjs';

/**
 * Utilidades para manejo de contraseñas
 */

const SALT_ROUNDS = 10;

// Hashear contraseña
export async function hashPassword(password: string): Promise<string> {
  return bcrypt.hash(password, SALT_ROUNDS);
}

// Comparar contraseña
export async function comparePassword(password: string, hash: string): Promise<boolean> {
  return bcrypt.compare(password, hash);
}
