import { Injectable } from '@nestjs/common';
import { InjectQueue } from '@nestjs/bullmq';
import { Queue } from 'bullmq';

@Injectable()
export class QueueService {
  constructor(@InjectQueue('incoming-messages') private messageQueue: Queue) { }

  async addMessage(data: any) {
    console.log('Mocking Queue: Adding message', data);
    // return this.messageQueue.add('webhook-event', data);
    return Promise.resolve();
  }
}
