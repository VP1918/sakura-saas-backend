import { Controller, Get, Post, Body } from '@nestjs/common';
import { RulesService } from './rules.service';
import { CreateRuleDto } from './dto/create-rule.dto';
import { AutomationRule } from '@prisma/client';
import { AiService } from '../ai/ai.service';

@Controller('rules')
export class RulesController {
    constructor(
        private readonly rulesService: RulesService,
        private readonly aiService: AiService,
    ) { }

    @Post()
    async create(@Body() createRuleDto: CreateRuleDto): Promise<AutomationRule> {
        return this.rulesService.create(createRuleDto);
    }

    @Get()
    async findAll(): Promise<AutomationRule[]> {
        return this.rulesService.findAll();
    }

    @Get('logs')
    async getLogs() {
        return this.rulesService.getLogs();
    }

    @Post('test-ai')
    async testAi(@Body() body: { message: string }) {
        // 1. Check for exact match rule
        const rule = await this.rulesService.findRuleByKeyword(body.message);
        if (rule) {
            return { reply: rule.replyText, source: 'rule' };
        }

        // 2. Fallback to AI
        const aiReply = await this.aiService.generateSmartReply(body.message, 'General support context');
        return { reply: aiReply, source: 'ai' };
    }
}
