import { IsString, IsInt, IsIn } from 'class-validator';

export class CarControlCommandDto {
  @IsString()
  @IsIn(['immobilizer'])
  command: 'immobilizer';

  @IsInt()
  muId: number;

  @IsString()
  @IsIn(['on', 'off'])
  state: 'on' | 'off';
}
