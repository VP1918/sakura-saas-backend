import { Module } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { RulesService } from './rules.service';
import { RulesController } from './rules.controller';
import { AiModule } from '../ai/ai.module';

@Module({
    imports: [AiModule],
    controllers: [RulesController],
    providers: [RulesService, PrismaService],
    exports: [RulesService],
})
export class RulesModule { }

