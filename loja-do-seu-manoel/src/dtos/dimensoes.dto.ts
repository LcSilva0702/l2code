import { IsNumber } from 'class-validator';

export class DimensoesDto {
  @IsNumber()
  altura: number;

  @IsNumber()
  largura: number;

  @IsNumber()
  comprimento: number;
}
