import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { EventEmitterModule } from '@nestjs/event-emitter';
import { NotificationService } from './notification.service';

@Module({
  imports: [
    EventEmitterModule.forRoot(), // Register Event Emitter globally
  ],
  controllers: [AppController],
  providers: [AppService, NotificationService],
})
export class AppModule {}
