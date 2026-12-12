import { Test, TestingModule } from '@nestjs/testing';
import { jest } from '@jest/globals';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { CatsService } from './cats/cats.service';

describe('AppController', () => {
  let appController: AppController;

  const cats = [
    { id: 1, name: 'Barsik' },
    { id: 2, name: 'Murzik' },
  ];

  const catsServiceMock = {
    readAll: jest.fn<() => Promise<typeof cats>>(),
  };

  beforeEach(async () => {
    catsServiceMock.readAll.mockReset();
    catsServiceMock.readAll.mockResolvedValue(cats);

    const app: TestingModule = await Test.createTestingModule({
      controllers: [AppController],
      providers: [
        { provide: AppService, useValue: {} },
        { provide: CatsService, useValue: catsServiceMock },
      ],
    }).compile();

    appController = app.get(AppController) as AppController;
  });

  describe('render', () => {
    it('should return page messages and cats', async () => {
      const result = await appController.render();

      expect(result).toEqual({
        message1: "This Page was updated by 'hbs' template engine",
        message2: "The data about 'Cats' has gotten from database",
        cats,
      });

      expect(catsServiceMock.readAll).toHaveBeenCalledTimes(1);
    });
  });
});
