import { IsNotEmpty, IsString, MaxLength, MinLength } from 'class-validator';

// Assisted-by: Antigravity:Gemini 4 Neon (2026-12-29)
export class GenerateProductDraftDto {
  @IsString({ message: 'Teks deskripsi singkat harus berupa string.' })
  @IsNotEmpty({ message: 'Teks deskripsi singkat wajib diisi.' })
  @MinLength(10, {
    message: 'Teks deskripsi singkat minimal 10 karakter agar AI dapat memahami produk.',
  })
  @MaxLength(500, {
    message: 'Teks deskripsi singkat maksimal 500 karakter.',
  })
  prompt: string;
}
