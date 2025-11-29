import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { BotConfig } from '@prisma/client';

@Injectable()
export class BotConfigService {
    constructor(private readonly prisma: PrismaService) { }

    async getConfig(): Promise<BotConfig> {
        const config = await this.prisma.botConfig.findFirst();
        if (config) {
            return config;
        }
        // Create default if missing
        return this.prisma.botConfig.create({
            data: {
                systemPrompt: 'You are a helpful assistant.',
                isActive: true,
            },
        });
    }

    async updateConfig(systemPrompt: string): Promise<BotConfig> {
        const config = await this.getConfig();
        return this.prisma.botConfig.update({
            where: { id: config.id },
            data: { systemPrompt },
        });
    }
}
