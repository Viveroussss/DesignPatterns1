import { IShape } from '../interfaces/IShape.js';
import { IObservable, IObserver } from '../interfaces/IObservable.js';
import { Point } from './Point.js';

export class ObservableShape implements IShape, IObservable {
  private readonly shape: IShape;

  private readonly observers: Set<IObserver> = new Set();

  readonly id: string;

  readonly name: string;

  constructor(shape: IShape) {
    this.shape = shape;
    this.id = shape.id;
    this.name = shape.name;
  }

  getFirstPoint(): Point {
    return this.shape.getFirstPoint();
  }

  getArea(): number | undefined {
    return this.shape.getArea?.();
  }

  getVolume(): number | undefined {
    return this.shape.getVolume?.();
  }

  getPerimeter(): number | undefined {
    return this.shape.getPerimeter?.();
  }

  getDistanceFromOrigin(): number | undefined {
    return this.shape.getDistanceFromOrigin?.();
  }

  attach(observer: IObserver): void {
    this.observers.add(observer);
  }

  detach(observer: IObserver): void {
    this.observers.delete(observer);
  }

  notify(): void {
    this.observers.forEach((observer) => {
      observer.update(this);
    });
  }

  getShape(): IShape {
    return this.shape;
  }
}

