import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsBoolean, IsOptional, IsString } from 'class-validator';

export class TwilioWhatsappStatusDto {
  @ApiProperty({
    example: 'whatsapp',
  })
  @IsString()
  ChannelPrefix!: string;

  @ApiProperty({
    example: '2010-04-01',
  })
  @IsString()
  ApiVersion!: string;

  @ApiProperty({
    example: 'delivered',
    enum: ['queued', 'sent', 'delivered', 'read', 'undelivered', 'failed'],
  })
  @IsString()
  MessageStatus!: string;

  @ApiProperty({
    example: 'MM088d096cf3b2bc9177bd2e81219d2f8e',
  })
  @IsString()
  SmsSid!: string;

  @ApiProperty({
    example: 'delivered',
  })
  @IsString()
  SmsStatus!: string;

  @ApiProperty({
    example: 'XEa0d7c9135a37cc931f6e458b22a8fead',
  })
  @IsString()
  ChannelInstallSid!: string;

  @ApiPropertyOptional({
    example: 'whatsapp:IN.1072140268699794',
  })
  @IsOptional()
  @IsString()
  ExternalUserId?: string;

  @ApiProperty({
    example: 'whatsapp:+918350051926',
  })
  @IsString()
  To!: string;

  @ApiProperty({
    example: 'whatsapp:+919002945791',
  })
  @IsString()
  From!: string;

  @ApiProperty({
    example: 'MM088d096cf3b2bc9177bd2e81219d2f8e',
  })
  @IsString()
  MessageSid!: string;

  @ApiPropertyOptional({
    example: 'false',
  })
  @IsOptional()
  @IsBoolean()
  StructuredMessage?: boolean;

  @ApiProperty({
    example: 'ACcfaade790161ed33f2f7a6b372e24f45',
  })
  @IsString()
  AccountSid!: string;

  @ApiPropertyOptional({
    example: '+91835005XXXX',
  })
  @IsOptional()
  @IsString()
  ChannelToAddress?: string;
}
