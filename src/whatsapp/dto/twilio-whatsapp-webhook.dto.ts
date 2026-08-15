import { ApiProperty } from '@nestjs/swagger';
import { IsJSON, IsString } from 'class-validator';

export class TwilioWhatsappWebhookDto {
  @ApiProperty({
    example: 'whatsapp:IN.1072140268699794',
  })
  @IsString()
  ExternalUserId!: string;

  @ApiProperty({
    example: 'SMec81d1e0e7f4887fb488d90bcb2f66fc',
  })
  @IsString()
  SmsMessageSid!: string;

  @ApiProperty({
    example: '0',
  })
  @IsString()
  NumMedia!: string;

  @ApiProperty({
    example: 'Diptendu Barman',
  })
  @IsString()
  ProfileName!: string;

  @ApiProperty({
    example: 'text',
  })
  @IsString()
  MessageType!: string;

  @ApiProperty({
    example: 'SMec81d1e0e7f4887fb488d90bcb2f66fc',
  })
  @IsString()
  SmsSid!: string;

  @ApiProperty({
    example: '918350051926',
  })
  @IsString()
  WaId!: string;

  @ApiProperty({
    example: 'received',
  })
  @IsString()
  SmsStatus!: string;

  @ApiProperty({
    example: 'Hello say something',
  })
  @IsString()
  Body!: string;

  @ApiProperty({
    example: 'whatsapp:+919002945791',
  })
  @IsString()
  To!: string;

  @ApiProperty({
    example: 'MG760c94dbb02ea31ead478464105e3525',
  })
  @IsString()
  MessagingServiceSid!: string;

  @ApiProperty({
    example: '1',
  })
  @IsString()
  NumSegments!: string;

  @ApiProperty({
    example: '0',
  })
  @IsString()
  ReferralNumMedia!: string;

  @ApiProperty({
    example: 'SMec81d1e0e7f4887fb488d90bcb2f66fc',
  })
  @IsString()
  MessageSid!: string;

  @ApiProperty({
    example: 'ACcfaade790161ed33f2f7a6b372e24f45',
  })
  @IsString()
  AccountSid!: string;

  @ApiProperty({
    example:
      '{"type":"whatsapp","data":{"context":{"ProfileName":"Diptendu Barman","WaId":"918350051926"}}}',
  })
  @IsJSON()
  ChannelMetadata!: string;

  @ApiProperty({
    example: 'whatsapp:+918350051926',
  })
  @IsString()
  From!: string;

  @ApiProperty({
    example: '2010-04-01',
  })
  @IsString()
  ApiVersion!: string;
}
