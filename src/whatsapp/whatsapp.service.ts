import { Injectable, Logger } from '@nestjs/common';
import { TwilioWhatsappWebhookDto } from './dto/twilio-whatsapp-webhook.dto';
import { TwilioWhatsappStatusDto } from './dto/twilio-whatsapp-status.dto';

@Injectable()
export class WhatsappService {
  private readonly logger = new Logger(WhatsappService.name);

  async handleIncomingMessage(body: TwilioWhatsappWebhookDto) {
    this.logger.log(`Received WhatsApp message:`, body);

    return {
      success: true,
    };
  }

  async handleMessageStatus(body: TwilioWhatsappStatusDto) {
    this.logger.log(`Received WhatsApp message status:`, body);

    return {
      success: true,
    };
  }

  async handleFallback(body: TwilioWhatsappWebhookDto) {
    this.logger.warn('Received fallback webhook:', {
      messageSid: body.MessageSid,
      from: body.From,
      body: body.Body,
    });

    // Important:
    // Save the message / enqueue it for processing.
    // Do not perform expensive AI processing here.

    return {
      success: true,
    };
  }
}
