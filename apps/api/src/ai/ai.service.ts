import { Injectable, Logger } from '@nestjs/common';
import { GoogleGenerativeAI } from '@google/generative-ai';
import { BotConfigService } from '../bot-config/bot-config.service';

@Injectable()
export class AiService {
  private genAI: GoogleGenerativeAI;
  private model: any;
  private readonly logger = new Logger(AiService.name);

  constructor(private readonly botConfigService: BotConfigService) {
    // 1. PASTE THE WORKING KEY FROM YOUR TERMINAL HERE:
    const apiKey = "AIzaSyBmPh8SPuXxHTpIgwjOd3HjorMv-KlHESk";

    this.genAI = new GoogleGenerativeAI(apiKey);
    this.model = this.genAI.getGenerativeModel({ model: 'gemini-2.0-flash' });
  }

  async generateSmartReply(userMessage: string, brandContext: string): Promise<string> {
    try {
      const config = await this.botConfigService.getConfig();
      const systemPrompt = config.systemPrompt;

      this.logger.log(`Calling Gemini 1.5 Flash with: ${userMessage} (Prompt: ${systemPrompt})`);

      const prompt = `${systemPrompt}\n\nUser Message: ${userMessage}`;

      const result = await this.model.generateContent(prompt);
      const response = await result.response;
      const text = response.text();
      this.logger.log(`Success! AI Replied: ${text}`);
      return text;
    } catch (error) {
      this.logger.error('CRITICAL GEMINI ERROR:', error);
      return 'I am unable to generate a reply at this moment.';
    }
  }
}