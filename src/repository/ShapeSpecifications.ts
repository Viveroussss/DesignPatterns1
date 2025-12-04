import { IShape } from '../interfaces/IShape.js';
import { ISpecification, AndSpecification, OrSpecification, NotSpecification } from './ISpecification.js';
import { Warehouse } from '../warehouse/Warehouse.js';

export { AndSpecification, OrSpecification, NotSpecification };

export class IdSpecification implements ISpecification<IShape> {
  private readonly id: string;

  constructor(id: string) {
    this.id = id;
  }

  isSatisfiedBy(item: IShape): boolean {
    return item.id === this.id;
  }
}

export class NameSpecification implements ISpecification<IShape> {
  private readonly name: string;

  constructor(name: string) {
    this.name = name;
  }

  isSatisfiedBy(item: IShape): boolean {
    return item.name === this.name;
  }
}

export class FirstQuadrantSpecification implements ISpecification<IShape> {
  isSatisfiedBy(item: IShape): boolean {
    const point = item.getFirstPoint();
    return point.x >= 0 && point.y >= 0;
  }
}

export class AreaRangeSpecification implements ISpecification<IShape> {
  private readonly minArea: number;

  private readonly maxArea: number;

  private readonly warehouse: Warehouse;

  constructor(minArea: number, maxArea: number, warehouse: Warehouse) {
    this.minArea = minArea;
    this.maxArea = maxArea;
    this.warehouse = warehouse;
  }

  isSatisfiedBy(item: IShape): boolean {
    const area = this.warehouse.getArea(item.id);
    if (area === undefined) {
      return false;
    }
    return area >= this.minArea && area <= this.maxArea;
  }
}

export class VolumeRangeSpecification implements ISpecification<IShape> {
  private readonly minVolume: number;

  private readonly maxVolume: number;

  private readonly warehouse: Warehouse;

  constructor(minVolume: number, maxVolume: number, warehouse: Warehouse) {
    this.minVolume = minVolume;
    this.maxVolume = maxVolume;
    this.warehouse = warehouse;
  }

  isSatisfiedBy(item: IShape): boolean {
    const volume = this.warehouse.getVolume(item.id);
    if (volume === undefined) {
      return false;
    }
    return volume >= this.minVolume && volume <= this.maxVolume;
  }
}

export class PerimeterRangeSpecification implements ISpecification<IShape> {
  private readonly minPerimeter: number;

  private readonly maxPerimeter: number;

  private readonly warehouse: Warehouse;

  constructor(minPerimeter: number, maxPerimeter: number, warehouse: Warehouse) {
    this.minPerimeter = minPerimeter;
    this.maxPerimeter = maxPerimeter;
    this.warehouse = warehouse;
  }

  isSatisfiedBy(item: IShape): boolean {
    const perimeter = this.warehouse.getPerimeter(item.id);
    if (perimeter === undefined) {
      return false;
    }
    return perimeter >= this.minPerimeter && perimeter <= this.maxPerimeter;
  }
}

export class DistanceFromOriginSpecification implements ISpecification<IShape> {
  private readonly minDistance: number;

  private readonly maxDistance: number;

  constructor(minDistance: number, maxDistance: number) {
    this.minDistance = minDistance;
    this.maxDistance = maxDistance;
  }

  isSatisfiedBy(item: IShape): boolean {
    const distance = item.getDistanceFromOrigin?.();
    if (distance === undefined) {
      return false;
    }
    return distance >= this.minDistance && distance <= this.maxDistance;
  }
}

