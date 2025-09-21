import { Test, TestingModule } from '@nestjs/testing';
import { AppController } from './app.controller';
import { AppService } from '../services/app.service';
import { ApiKeyGuard } from '../security/app.security';
import { ExecutionContext } from '@nestjs/common';

const mockAppService = {
  embalarPedidos: jest.fn(),
};

class MockApiKeyGuard {
  canActivate(context: ExecutionContext): boolean {
    return true;
  }
}

describe('AppController', () => {
  let appController: AppController;

  beforeEach(async () => {
    const moduleRef: TestingModule = await Test.createTestingModule({
      controllers: [AppController],
      providers: [
        {
          provide: AppService,
          useValue: mockAppService,
        },
      ],
    })
      .overrideGuard(ApiKeyGuard)
      .useClass(MockApiKeyGuard)
      .compile();

    appController = moduleRef.get<AppController>(AppController);
  });

  it('deve estar definido', () => {
    expect(appController).toBeDefined();
  });

  it('deve chamar AppService.embalarPedidos e retornar resultado', () => {
    const pedidosMock = [
      {
        pedido_id: 1,
        produtos: [
          { produto_id: 'PS5', dimensoes: { altura: 40, largura: 10, comprimento: 25 } },
        ],
      },
    ];

    const resultadoMock = {
      pedidos: [
        {
          pedido_id: 1,
          caixas: [
            { caixa_id: 'Caixa 1', produtos: ['PS5'] },
          ],
        },
      ],
    };

    mockAppService.embalarPedidos.mockReturnValue(resultadoMock);

    const resultado = appController.embalarPedidos({ pedidos: pedidosMock });

    expect(mockAppService.embalarPedidos).toHaveBeenCalledWith(pedidosMock);
    expect(resultado).toEqual(resultadoMock);
  });
});
