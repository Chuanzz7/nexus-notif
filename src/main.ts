import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { MicroserviceOptions, Transport } from '@nestjs/microservices';
import { Logger } from '@nestjs/common';

async function bootstrap() {
  const logger = new Logger('Bootstrap');
  const app = await NestFactory.create(AppModule);

  // Connect the Kafka microservice
  app.connectMicroservice<MicroserviceOptions>({
    transport: Transport.KAFKA,
    options: {
      client: {
        brokers: ['localhost:9094'], // Your Kafka broker(s)
      },
      consumer: {
        groupId: 'nexus-notifier-consumer', // A unique consumer group ID
      },
    },
  });

  // Start all microservices
  await app.startAllMicroservices();
  logger.log('Kafka microservice is listening...');

  // If you also want to run an HTTP server (e.g., for the SSE endpoint later)
  await app.listen(3000);
  logger.log(`HTTP server is running on: ${await app.getUrl()}`);
}
bootstrap();