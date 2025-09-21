import { IsNumber, ValidateNested } from 'class-validator';
import { Type } from 'class-transformer';
import { ProdutoDto } from './produto.dto';
import { ApiProperty } from '@nestjs/swagger';

export class PedidoDto {
  @ApiProperty({ example: 1, description: 'Identificador do pedido' })
  @IsNumber()
  pedido_id: number;

  @ApiProperty({
    type: [ProdutoDto],
    description: 'Lista de produtos do pedido',
    example: [
      {
        produto_id: 'PS5',
        dimensoes: {
          altura: 40,
          largura: 10,
          comprimento: 25,
        },
      },
    ],
  })
  @ValidateNested({ each: true })
  @Type(() => ProdutoDto)
  produtos: ProdutoDto[];
}
