import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import cookieParser from 'cookie-parser';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  app.enableCors({
    origin: true,
    credentials: true
  })

  app.use(cookieParser(process.env.cookieSecrete))

  await app.listen(process.env.PORT ?? 3000).then(
    ()=>{
      console.log(`App is running on http://localhost:${process.env.PORT}`)
    }
  );
}
bootstrap();
