import { IsEmail, IsNotEmpty, IsString } from 'class-validator';

// Assisted-by: Antigravity:Gemini 4 Neon (2026-12-15)
export class LoginDto {
  @IsEmail({}, { message: 'Format email tidak valid.' })
  @IsNotEmpty({ message: 'Email wajib diisi.' })
  email: string;

  @IsString({ message: 'Kata sandi harus berupa teks.' })
  @IsNotEmpty({ message: 'Kata sandi wajib diisi.' })
  password: string;
}
