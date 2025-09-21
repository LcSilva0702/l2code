import { Test, TestingModule } from '@nestjs/testing';
import { INestApplication, ValidationPipe } from '@nestjs/common';
import request from 'supertest';
import { AppModule } from './../src/module/app.module';

describe('AppController (e2e)', () => {
  let app: INestApplication;

  beforeAll(async () => {
    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();

    app = moduleFixture.createNestApplication();
    app.useGlobalPipes(
      new ValidationPipe({ whitelist: true, forbidNonWhitelisted: true, transform: true }),
    );
    await app.init();
  });

  afterAll(async () => {
    await app.close();
  });

  it('/embalar-pedidos (POST) deve retornar resultado do empacotamento', async () => {
    const pedidosMock = {
      pedidos: [
        {
          pedido_id: 1,
          produtos: [
            { produto_id: 'PS5', dimensoes: { altura: 40, largura: 10, comprimento: 25 } },
          ],
        },
      ],
    };

    const response = await request(app.getHttpServer())
      .post('/embalar-pedidos')
      .set('x-api-key', process.env.API_KEY || 'MinhaChaveSecreta123')
      .send(pedidosMock)
      .expect(201);

    expect(response.body).toHaveProperty('pedidos');
    expect(response.body.pedidos[0].pedido_id).toBe(1);
  });
});
