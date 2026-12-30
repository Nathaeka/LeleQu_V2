import 'dotenv/config';
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { configureApp } from './app.setup';

// Assisted-by: Antigravity:Gemini 4 Neon (2026-12-30)
async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  configureApp(app);

  const port = process.env.PORT ?? 3001;
  await app.listen(port, '0.0.0.0');
  console.log(`LeleQu NestJS API running on http://localhost:${port}`);
}
void bootstrap();
