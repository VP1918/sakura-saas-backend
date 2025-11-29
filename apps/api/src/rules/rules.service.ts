import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { AutomationRule } from '@prisma/client';
import { CreateRuleDto } from './dto/create-rule.dto';

@Injectable()
export class RulesService {
    constructor(private readonly prisma: PrismaService) { }

    async create(createRuleDto: CreateRuleDto): Promise<AutomationRule> {
        const { triggerKeyword, replyText } = createRuleDto;
        return this.prisma.automationRule.create({
            data: {
                triggerKeyword,
                replyText,
                isActive: true,
            },
        });
    }

    async findAll(): Promise<AutomationRule[]> {
        return this.prisma.automationRule.findMany();
    }

    async findRuleByKeyword(keyword: string): Promise<AutomationRule | null> {
        return this.prisma.automationRule.findFirst({
            where: {
                triggerKeyword: {
                    equals: keyword,
                    mode: 'insensitive', // Case-insensitive match
                },
                isActive: true,
            },
        });
    }

    async getLogs() {
        return this.prisma.chatLog.findMany({
            orderBy: { createdAt: 'desc' },
            take: 20,
        });
    }
}
