import { Module } from '@nestjs/common';
import { WebhooksController } from './webhooks.controller';
import { QueueModule } from '../queue/queue.module';
import { ConfigModule } from '@nestjs/config';
import { WebhooksService } from './webhooks.service';

import { RulesModule } from '../rules/rules.module';
import { AiModule } from '../ai/ai.module';
import { PrismaModule } from '../prisma/prisma.module';

@Module({
    imports: [QueueModule, ConfigModule, RulesModule, AiModule, PrismaModule],
    controllers: [WebhooksController],
    providers: [WebhooksService],
})
export class WebhooksModule { }
