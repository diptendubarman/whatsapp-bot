import { Body, Controller, Post } from '@nestjs/common';
import { WhatsappService } from './whatsapp.service';
import {
  ApiBody,
  ApiConsumes,
  ApiOperation,
  ApiResponse,
  ApiTags,
} from '@nestjs/swagger';
import { TwilioWhatsappWebhookDto } from './dto/twilio-whatsapp-webhook.dto';
import { TwilioWhatsappStatusDto } from './dto/twilio-whatsapp-status.dto';

@ApiTags('WhatsApp')
@Controller('whatsapp')
export class WhatsappController {
  constructor(private readonly whatsappService: WhatsappService) {}

  @Post('incoming')
  @ApiOperation({
    summary: 'Receive incoming WhatsApp message',
    description:
      'Webhook endpoint used by Twilio for incoming WhatsApp messages.',
  })
  @ApiConsumes('application/x-www-form-urlencoded')
  @ApiBody({
    type: TwilioWhatsappWebhookDto,
  })
  @ApiResponse({
    status: 200,
    description: 'Message received successfully.',
  })
  async handleWhatsappWebhook(@Body() body: TwilioWhatsappWebhookDto) {
    return this.whatsappService.handleIncomingMessage(body);
  }

  @Post('status')
  @ApiOperation({
    summary: 'Receive WhatsApp outbound message status',
    description:
      'Receives delivery status updates from Twilio for outbound WhatsApp messages.',
  })
  @ApiConsumes('application/x-www-form-urlencoded')
  @ApiBody({
    type: TwilioWhatsappStatusDto,
  })
  @ApiResponse({
    status: 200,
    description: 'Status received successfully.',
  })
  async handleStatus(@Body() body: TwilioWhatsappStatusDto) {
    return this.whatsappService.handleMessageStatus(body);
  }

  @Post('fallback')
  @ApiOperation({
    summary: 'Handle WhatsApp incoming webhook fallback',
    description:
      'Fallback endpoint called when the primary incoming WhatsApp webhook cannot be delivered successfully.',
  })
  @ApiConsumes('application/x-www-form-urlencoded')
  @ApiBody({
    type: TwilioWhatsappWebhookDto,
  })
  @ApiResponse({
    status: 200,
    description: 'Fallback webhook received successfully.',
  })
  async handleFallback(@Body() body: TwilioWhatsappWebhookDto) {
    return this.whatsappService.handleFallback(body);
  }
}
