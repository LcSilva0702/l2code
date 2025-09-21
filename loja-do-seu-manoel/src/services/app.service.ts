import { Injectable } from '@nestjs/common';
import { EntradaDto } from '../dtos/entrada.dto';
import { PedidoDto } from '../dtos/pedido.dto';
import { ProdutoDto } from '../dtos/produto.dto';

@Injectable()
export class AppService {
  embalarPedidos(body: EntradaDto | PedidoDto[]): any {
    const caixas = [
      { id: 'Caixa 1', altura: 30, largura: 40, comprimento: 80 },
      { id: 'Caixa 2', altura: 50, largura: 50, comprimento: 40 },
      { id: 'Caixa 3', altura: 50, largura: 80, comprimento: 60 },
    ];

    const volume = (d: { altura: number; largura: number; comprimento: number }) =>
      d.altura * d.largura * d.comprimento;

    const listaPedidos: PedidoDto[] = (body as EntradaDto).pedidos ?? (body as PedidoDto[]);

    return {
      pedidos: listaPedidos.map((p) => {
        const produtos = p.produtos.map((prod: ProdutoDto) => ({
          ...prod,
          volume: volume(prod.dimensoes),
        }));

        const volumeTotal = produtos.reduce((acc, cur) => acc + cur.volume, 0);

        let caixaEscolhida = caixas.find(
          (c) =>
            produtos.every(
              (prod) =>
                prod.dimensoes.altura <= c.altura &&
                prod.dimensoes.largura <= c.largura &&
                prod.dimensoes.comprimento <= c.comprimento
            ) && volumeTotal <= volume(c)
        );

        let caixasPedido: any[] = [];
        if (caixaEscolhida) {
          caixasPedido.push({
            caixa_id: caixaEscolhida.id,
            produtos: produtos.map((x) => x.produto_id),
          });
        } else {
          for (const prod of produtos) {
            const caixaIndividual = caixas.find(
              (c) =>
                prod.dimensoes.altura <= c.altura &&
                prod.dimensoes.largura <= c.largura &&
                prod.dimensoes.comprimento <= c.comprimento
            );
            if (caixaIndividual) {
              caixasPedido.push({
                caixa_id: caixaIndividual.id,
                produtos: [prod.produto_id],
              });
            } else {
              caixasPedido.push({
                caixa_id: null,
                produtos: [prod.produto_id],
                observacao: 'Produto não cabe em nenhuma caixa disponível.',
              });
            }
          }
        }

        return {
          pedido_id: p.pedido_id,
          caixas: caixasPedido,
        };
      }),
    };
  }
}
