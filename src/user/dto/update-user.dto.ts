import { IsEmail, IsNotEmpty, IsString } from '@nestjs/class-validator';


export class UpdateUserDto {
  @IsNotEmpty()
  @IsString()
  readonly name: string;
}