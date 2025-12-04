import { IObserver, IObservable } from '../interfaces/IObservable.js';
import { IShape } from '../interfaces/IShape.js';
import { ObservableShape } from '../entities/ObservableShape.js';

export class Warehouse implements IObserver {
  private static instance: Warehouse | null = null;

  private readonly areas: Map<string, number> = new Map();

  private readonly volumes: Map<string, number> = new Map();

  private readonly perimeters: Map<string, number> = new Map();

  private constructor() {
    // Приватный конструктор для Singleton
  }

  static getInstance(): Warehouse {
    if (Warehouse.instance === null) {
      Warehouse.instance = new Warehouse();
    }
    return Warehouse.instance;
  }

  update(observable: IObservable): void {
    if (observable instanceof ObservableShape) {
      const shape = observable.getShape();
      this.updateShapeData(shape);
    }
  }

  updateShapeData(shape: IShape): void {
    if (shape.getArea !== undefined) {
      const area = shape.getArea();
      if (area !== undefined) {
        this.areas.set(shape.id, area);
      }
    }

    if (shape.getVolume !== undefined) {
      const volume = shape.getVolume();
      if (volume !== undefined) {
        this.volumes.set(shape.id, volume);
      }
    }

    if (shape.getPerimeter !== undefined) {
      const perimeter = shape.getPerimeter();
      if (perimeter !== undefined) {
        this.perimeters.set(shape.id, perimeter);
      }
    }
  }

  getArea(shapeId: string): number | undefined {
    return this.areas.get(shapeId);
  }

  getVolume(shapeId: string): number | undefined {
    return this.volumes.get(shapeId);
  }

  getPerimeter(shapeId: string): number | undefined {
    return this.perimeters.get(shapeId);
  }

  removeShape(shapeId: string): void {
    this.areas.delete(shapeId);
    this.volumes.delete(shapeId);
    this.perimeters.delete(shapeId);
  }

  getAllAreas(): Map<string, number> {
    return new Map(this.areas);
  }

  getAllVolumes(): Map<string, number> {
    return new Map(this.volumes);
  }

  getAllPerimeters(): Map<string, number> {
    return new Map(this.perimeters);
  }

  clear(): void {
    this.areas.clear();
    this.volumes.clear();
    this.perimeters.clear();
  }
}

