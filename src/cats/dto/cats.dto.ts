export class CatsDto {
  private _id: number;
  public get id(): number {
    return this._id;
  }
  public set id(value: number) {
    this._id = value;
  }

  private _name: string;
  public get name(): string {
    return this._name;
  }
  public set name(value: string) {
    this._name = value;
  }

  private _createdOn: Date;
  public get createdOn(): Date {
    return this._createdOn;
  }
  public set createdOn(value: Date) {
    this._createdOn = value;
  }

  private _fl: boolean;
  public get fl(): boolean {
    return this._fl;
  }
  public set fl(value: boolean) {
    this._fl = value;
  }

  constructor(id: number, name: string, createdOn: Date, fl: boolean) {
    this.id = id;
    this.name = name;
    this.createdOn = createdOn;
    this.fl = fl;
  }
}
