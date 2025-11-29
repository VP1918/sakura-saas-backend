import { Controller, Get, Patch, Body } from '@nestjs/common';
import { BotConfigService } from './bot-config.service';

@Controller('config')
export class BotConfigController {
    constructor(private readonly botConfigService: BotConfigService) { }

    @Get()
    async getConfig() {
        return this.botConfigService.getConfig();
    }

    @Patch()
    async updateConfig(@Body() body: { systemPrompt: string }) {
        return this.botConfigService.updateConfig(body.systemPrompt);
    }
}
