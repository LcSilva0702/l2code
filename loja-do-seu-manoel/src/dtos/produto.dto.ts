import { IsString, ValidateNested } from 'class-validator';
import { Type } from 'class-transformer';
import { DimensoesDto } from './dimensoes.dto';

export class ProdutoDto {
  @IsString()
  produto_id: string;

  @ValidateNested()
  @Type(() => DimensoesDto)
  dimensoes: DimensoesDto;
}