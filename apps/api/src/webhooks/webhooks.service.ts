import { Injectable, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import axios from 'axios';
import { RulesService } from '../rules/rules.service';
import { AiService } from '../ai/ai.service';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class WebhooksService {
    private readonly logger = new Logger(WebhooksService.name);

    constructor(
        private readonly configService: ConfigService,
        private readonly rulesService: RulesService,
        private readonly aiService: AiService,
        private readonly prisma: PrismaService,
    ) { }

    async processWebhook(body: any) {
        this.logger.log('Incoming Webhook:', JSON.stringify(body));

        try {
            const entry = body.entry?.[0];
            const messaging = entry?.messaging?.[0];

            if (!messaging) {
                this.logger.debug('No messaging object found in webhook body (might be a status update)');
                return;
            }

            const senderId = messaging.sender?.id;
            const messageText = messaging.message?.text;

            if (!senderId || !messageText) {
                this.logger.debug('Missing senderId or messageText in messaging object');
                return;
            }

            this.logger.log(`Received message from ${senderId}: ${messageText}`);

            // 1. Check for Automation Rules
            let replyText = '';
            let source = 'AI';
            const rule = await this.rulesService.findRuleByKeyword(messageText);

            if (rule) {
                this.logger.log(`Matched Rule: ${rule.triggerKeyword}`);
                replyText = rule.replyText;
                source = 'Rule';
            } else {
                // 2. Fallback to AI
                this.logger.log('No rule matched. Falling back to AI...');
                replyText = await this.aiService.generateSmartReply(messageText, 'Instagram User');
                source = 'AI';
            }

            // 3. Log to Database
            await this.prisma.chatLog.create({
                data: {
                    senderId,
                    message: messageText,
                    reply: replyText,
                    source,
                },
            });
            this.logger.log('Chat Interaction Logged to DB');

            // 4. Send Reply via Graph API
            if (replyText) {
                await this.sendReply(senderId, replyText);
            } else {
                this.logger.warn('No reply text generated.');
            }

        } catch (error) {
            this.logger.error('Error processing webhook:', error);
        }
    }

    private async sendReply(recipientId: string, text: string) {
        const pageAccessToken = this.configService.get<string>('PAGE_ACCESS_TOKEN');

        if (!pageAccessToken || pageAccessToken.includes('PLACEHOLDER')) {
            this.logger.warn('PAGE_ACCESS_TOKEN is missing or is a placeholder. Skipping API call.');
            this.logger.log(`[SIMULATION] Would have sent to ${recipientId}: ${text}`);
            return;
        }

        const url = `https://graph.facebook.com/v21.0/me/messages?access_token=${pageAccessToken}`;

        const payload = {
            recipient: { id: recipientId },
            message: { text: text },
        };

        try {
            await axios.post(url, payload);
            this.logger.log(`Reply Sent Successfully to ${recipientId}`);
        } catch (error) {
            this.logger.error('Facebook API Error:', error.response?.data || error.message);
        }
    }
}
