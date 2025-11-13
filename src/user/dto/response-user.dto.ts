import { IsNotEmpty, IsString } from '@nestjs/class-validator';

export class ResponseUserDto {

  @IsNotEmpty()
  @IsString()
  readonly id: string;

  @IsNotEmpty()
  @IsString()
  readonly name: string;
}