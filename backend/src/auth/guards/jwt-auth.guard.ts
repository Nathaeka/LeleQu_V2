import { Injectable } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';

// Assisted-by: Antigravity:Gemini 4 Neon (2026-12-15)
@Injectable()
export class JwtAuthGuard extends AuthGuard('jwt') {}
