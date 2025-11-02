import { Module } from '@nestjs/common';
import { KafkaConsumerService } from './kafka.consumer.service';

@Module({
  // We register our KafkaConsumerService as a controller here
  // so NestJS can manage it and bind the message patterns.
  controllers: [KafkaConsumerService],
})
export class KafkaModule {}
