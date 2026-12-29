import { Module } from '@nestjs/common';
import { UsersService } from './users.service';

// Assisted-by: Antigravity:Gemini 4 Neon (2026-12-15)
@Module({
  providers: [UsersService],
  exports: [UsersService],
})
export class UsersModule {}
