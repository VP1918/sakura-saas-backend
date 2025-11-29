import { Module } from '@nestjs/common';
import { AiService } from './ai.service';
import { ConfigModule } from '@nestjs/config';

import { BotConfigModule } from '../bot-config/bot-config.module';

@Module({
    imports: [ConfigModule, BotConfigModule],
    providers: [AiService],
    exports: [AiService],
})
export class AiModule { }
