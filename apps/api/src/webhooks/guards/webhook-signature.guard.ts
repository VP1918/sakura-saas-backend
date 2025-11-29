import { CanActivate, ExecutionContext, Injectable, UnauthorizedException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import * as crypto from 'crypto';
import { Request } from 'express';

@Injectable()
export class WebhookSignatureGuard implements CanActivate {
    constructor(private configService: ConfigService) { }

    canActivate(context: ExecutionContext): boolean {
        const request = context.switchToHttp().getRequest<Request>();
        const signature = request.headers['x-hub-signature-256'] as string;

        if (!signature) {
            throw new UnauthorizedException('Missing signature header');
        }

        const appSecret = this.configService.get<string>('APP_SECRET');
        if (!appSecret) {
            console.warn('APP_SECRET not configured');
            return false;
        }

        const hmac = crypto.createHmac('sha256', appSecret);
        const digest = 'sha256=' + hmac.update(JSON.stringify(request.body)).digest('hex');

        return signature === digest;
    }
}
