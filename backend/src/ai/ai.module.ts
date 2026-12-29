import { Module } from '@nestjs/common';
import { AiController } from './ai.controller';
import { AiService } from './ai.service';

// Assisted-by: Antigravity:Gemini 4 Neon (2026-12-29)
@Module({
  controllers: [AiController],
  providers: [AiService],
})
export class AiModule {}
