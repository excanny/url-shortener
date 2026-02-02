import { IsString, IsUrl, IsOptional } from 'class-validator';

export class CreateUrlDto {
  @IsUrl({}, { message: 'provide valid URL' })
  @IsString()
  originalUrl: string;

  @IsOptional()
  @IsString()
  shortCode?: string;
}