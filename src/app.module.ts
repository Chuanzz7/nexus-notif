import { Module } from '@nestjs/common';
import { KafkaModule } from './kafka/kafka.module';

@Module({
  imports: [
    // ... other modules like MongooseModule will go here later
    KafkaModule,
  ],
  controllers: [],
  providers: [],
})
export class AppModule {}
