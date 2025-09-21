import { ValidateNested } from 'class-validator';
import { Type } from 'class-transformer';
import { PedidoDto } from './pedido.dto';
import { ApiProperty } from '@nestjs/swagger';

export class EntradaDto {
  @ApiProperty({ type: [PedidoDto] })
  @ValidateNested({ each: true })
  @Type(() => PedidoDto)
  pedidos: PedidoDto[];
}
