import { Controller, Post, Body, UseGuards } from '@nestjs/common';
import { AppService } from '../services/app.service';
import { EntradaDto } from '../dtos/entrada.dto';
import { SaidaDto } from '../dtos/saida.dto';
import { ApiBody, ApiResponse, ApiSecurity, ApiTags } from '@nestjs/swagger';
import { ApiKeyGuard } from '../security/app.security';

@ApiTags('Pedidos') 
@Controller()
@UseGuards(ApiKeyGuard)
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Post('embalar-pedidos')
  @ApiBody({ type: EntradaDto })
  @ApiSecurity('apiKey')
  @ApiResponse({
    status: 200,
    description: 'Resultado do empacotamento dos pedidos',
    type: SaidaDto,
  })
  embalarPedidos(@Body() body: EntradaDto): SaidaDto {
    return this.appService.embalarPedidos(body.pedidos);
  }
}
