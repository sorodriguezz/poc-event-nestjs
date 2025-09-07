import { Injectable } from '@nestjs/common';
import { EventEmitter2 } from '@nestjs/event-emitter';
import { UserCreatedEvent } from './user-create-event';

@Injectable()
export class AppService {
  constructor(private eventEmitter: EventEmitter2) {}

  createUser(userId: string, email: string) {
    // Business logic to create the user
    console.log(`User created: ${userId}, ${email}`);

    // Emit the event after the user is created
    const userCreatedEvent = new UserCreatedEvent(userId, email);
    this.eventEmitter.emit('user.created', userCreatedEvent);
  }
}
