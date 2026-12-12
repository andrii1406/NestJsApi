import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { NestExpressApplication } from '@nestjs/platform-express';
import * as fs from 'node:fs';
import * as Handlebars from 'handlebars';

async function bootstrap() {
  const app = await NestFactory.create<NestExpressApplication>(AppModule);

  const expressApp = app.getHttpAdapter().getInstance();

  expressApp.engine(
    'hbs',
    (
      filePath: string,
      options: Record<string, any>,
      callback: (error: Error | null, html?: string) => void,
    ) => {
      fs.readFile(filePath, 'utf8', (error, source) => {
        if (error) {
          return callback(error);
        }

        try {
          const template = Handlebars.compile(source);
          const html = template(options);
          callback(null, html);
        } catch (err) {
          callback(err as Error);
        }
      });
    },
  );

  app.setViewEngine('hbs');
  app.setGlobalPrefix('api/v1');

  await app.listen(8080);
}

bootstrap();
