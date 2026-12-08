import { Global, Module } from '@nestjs/common';
import { PrismaService } from './prisma.service';

// Assisted-by: Antigravity:Gemini 4 Hydrogen (2026-12-08)
@Global()
@Module({
  providers: [PrismaService],
  exports: [PrismaService],
})
export class PrismaModule {}
