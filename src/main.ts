import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.useGlobalPipes(
    new ValidationPipe({ whitelist: true, forbidNonWhitelisted: true }),
  );
  app.setGlobalPrefix('api');

  // Configure Swagger
  const config = new DocumentBuilder()
    .setTitle('IoT Scooter API Service')
    .setDescription(
      'API service compatible with Mobiliz for scooter fleet management',
    )
    .setVersion('1.0')
    .addApiKey(
      { type: 'apiKey', name: 'Mobiliz-Token', in: 'header' },
      'mobiliz-token',
    )
    .addServer('http://localhost:3000', 'Development')
    .addServer('https://your-domain.com', 'Production')
    .addTag('Companies', 'Company management endpoints')
    .addTag('Vehicles', 'Vehicle management endpoints')
    .addTag('Fleets', 'Fleet management endpoints')
    .addTag('Groups', 'Group management endpoints')
    .addTag('Car Controls', 'Vehicle engine control endpoints')
    .addTag('Vehicle Locations', 'GPS and sensor data endpoints')
    .addTag('Monitoring', 'System monitoring and metrics')
    .build();

  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('api/docs', app, document);

  await app.listen(process.env.PORT ?? 3000);
  console.log(
    `Application is running on: http://localhost:${process.env.PORT ?? 3000}`,
  );
  console.log(
    `Swagger documentation: http://localhost:${process.env.PORT ?? 3000}/api/docs`,
  );
}
bootstrap();
