// src/kafka/kafka.consumer.service.ts

import { Controller, Logger } from '@nestjs/common';
import { MessagePattern, Payload } from '@nestjs/microservices';
import * as kafkaPayloadsInterface from '../shared/interfaces/kafka-payloads.interface';

// A controller is used here to define a collection of message handlers.
// It's not an HTTP controller in this context.
@Controller()
export class KafkaConsumerService {
  private readonly logger = new Logger(KafkaConsumerService.name);

  // This method will be triggered when a message is published to the 'orders.placed' topic.
  @MessagePattern('orders.placed')
  handleOrderPlaced(
    @Payload() message: kafkaPayloadsInterface.OrderPlacedPayload,
  ) {
    this.logger.log(
      'Received new order placement event for order ID:',
      message.orderId,
    );
    this.logger.debug('Payload:', JSON.stringify(message, null, 2));

    // Here is where you would trigger your other services:
    // 1. Pass the payload to the Decision Service to see if a notification should be sent.
    // 2. If yes, get the template and recipient info.
    // 3. Call the Email Service to send the notification.
  }

  // This method handles messages from the 'users.registered' topic.
  @MessagePattern('users.registered')
  handleUserRegistered(
    @Payload() message: kafkaPayloadsInterface.UserRegisteredPayload,
  ) {
    this.logger.log(
      'Received new user registration event for user:',
      message.email,
    );
    this.logger.debug('Payload:', JSON.stringify(message, null, 2));

    // TODO: Implement business logic for user registration notifications.
  }
}
