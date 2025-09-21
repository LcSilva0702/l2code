import { ApiProperty } from '@nestjs/swagger';

export class CaixaSaidaDto {
  @ApiProperty({ example: 'Caixa 1', nullable: true })
  caixa_id: string | null;

  @ApiProperty({ example: ['PS5', 'Volante'] })
  produtos: string[];

  @ApiProperty({
    required: false,
    example: 'Produto não cabe em nenhuma caixa disponível.',
  })
  observacao?: string;
}

export class PedidoSaidaDto {
  @ApiProperty({ example: 1 })
  pedido_id: number;

  @ApiProperty({ type: [CaixaSaidaDto] })
  caixas: CaixaSaidaDto[];
}

export class SaidaDto {
  @ApiProperty({ type: [PedidoSaidaDto] })
  pedidos: PedidoSaidaDto[];
}
