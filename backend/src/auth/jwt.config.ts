import type { JwtSignOptions } from '@nestjs/jwt';

export function getJwtSecret(): string {
  const secret = process.env.JWT_SECRET?.trim();
  if (!secret) {
    throw new Error(
      'Environment variable JWT_SECRET wajib dikonfigurasi di file .env.',
    );
  }
  return secret;
}

export function getJwtExpiresIn(): JwtSignOptions['expiresIn'] {
  return (process.env.JWT_EXPIRES_IN?.trim() ||
    '1d') as JwtSignOptions['expiresIn'];
}
