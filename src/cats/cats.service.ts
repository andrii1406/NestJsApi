import { DataSource, InsertResult } from 'typeorm';
import { Injectable } from '@nestjs/common';
import { CatsMapper } from './mapper/cats.mapper';
import { CatsModel } from './model/cats.model';
import { CatsDto } from './dto/cats.dto';

@Injectable()
export class CatsService {
  constructor(
    private readonly dataSource: DataSource,
    private readonly catsMapper: CatsMapper,
  ) {}

  async readAll(): Promise<CatsModel[]> {
    return this.dataSource.getRepository<CatsModel>(CatsModel).find();
  }

  async create(catsDto: CatsDto): Promise<InsertResult> {
    return this.dataSource
      .createQueryBuilder()
      .insert()
      .into(CatsModel)
      .values(this.catsMapper.mapToModel(catsDto))
      .execute();
  }
}
