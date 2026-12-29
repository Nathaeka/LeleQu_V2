import { IsEmail, IsNotEmpty, IsString, MinLength } from 'class-validator';

// Assisted-by: Antigravity:Gemini 4 Neon (2026-12-15)
export class RegisterDto {
  @IsString({ message: 'Nama lengkap harus berupa teks.' })
  @IsNotEmpty({ message: 'Nama lengkap wajib diisi.' })
  @MinLength(2, { message: 'Nama lengkap minimal 2 karakter.' })
  name: string;

  @IsEmail({}, { message: 'Format email tidak valid.' })
  @IsNotEmpty({ message: 'Email wajib diisi.' })
  email: string;

  @IsString({ message: 'Kata sandi harus berupa teks.' })
  @IsNotEmpty({ message: 'Kata sandi wajib diisi.' })
  @MinLength(6, { message: 'Kata sandi minimal 6 karakter.' })
  password: string;
}
