import { IsEmail, IsOptional, IsString, Matches, MaxLength, MinLength } from "class-validator";

export class UpdateManagementSettingsDto {
  @IsOptional()
  @IsString()
  @MinLength(2)
  @MaxLength(80)
  brandName?: string;

  @IsOptional()
  @IsString()
  @MinLength(2)
  @MaxLength(120)
  tagline?: string;

  @IsOptional()
  @IsString()
  @MinLength(4)
  @MaxLength(120)
  domain?: string;

  @IsOptional()
  @IsEmail()
  @MaxLength(160)
  supportEmail?: string;

  @IsOptional()
  @IsString()
  @Matches(/^[0-9+ ]{9,18}$/)
  whatsappLocal?: string;

  @IsOptional()
  @IsString()
  @Matches(/^[0-9]{9,18}$/)
  whatsappE164?: string;

  @IsOptional()
  @IsString()
  @MinLength(10)
  @MaxLength(220)
  customerPromise?: string;
}
