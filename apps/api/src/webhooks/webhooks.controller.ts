import { Controller, Post, Get, Body, Query, UseGuards, HttpCode, HttpStatus, ForbiddenException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { WebhooksService } from './webhooks.service';
import { QueueService } from '../queue/queue.service';
import { WebhookSignatureGuard } from './guards/webhook-signature.guard';

@Controller('webhooks')
export class WebhooksController {
    constructor(
        private readonly queueService: QueueService,
        private readonly configService: ConfigService,
        private readonly webhooksService: WebhooksService,
    ) { }

    @Get('instagram')
    verifyInstagramWebhook(
        @Query('hub.mode') mode: string,
        @Query('hub.verify_token') token: string,
        @Query('hub.challenge') challenge: string,
    ) {
        const verifyToken = this.configService.get<string>('WEBHOOK_VERIFY_TOKEN');

        if (mode === 'subscribe' && token === verifyToken) {
            return challenge;
        }

        throw new ForbiddenException();
    }

    @Post('instagram')
    @HttpCode(HttpStatus.OK)
    @UseGuards(WebhookSignatureGuard)
    async handleInstagramWebhook(@Body() payload: any) {
        this.webhooksService.processWebhook(payload);
        await this.queueService.addMessage(payload);
        return { status: 'received' };
    }
}
