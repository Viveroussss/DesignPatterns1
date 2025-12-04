import { IShape } from '../interfaces/IShape.js';
import { ISpecification } from './ISpecification.js';
import { ObservableShape } from '../entities/ObservableShape.js';
import { Warehouse } from '../warehouse/Warehouse.js';
import { Comparator } from '../comparators/ShapeComparators.js';

export class ShapeRepository {
  private readonly shapes: Map<string, ObservableShape> = new Map();

  private readonly warehouse: Warehouse;

  constructor() {
    this.warehouse = Warehouse.getInstance();
  }

  add(shape: IShape): void {
    const observableShape = new ObservableShape(shape);
    observableShape.attach(this.warehouse);
    this.shapes.set(shape.id, observableShape);
    this.warehouse.updateShapeData(shape);
  }

  remove(shapeId: string): boolean {
    const shape = this.shapes.get(shapeId);
    if (shape) {
      shape.detach(this.warehouse);
      this.shapes.delete(shapeId);
      this.warehouse.removeShape(shapeId);
      return true;
    }
    return false;
  }

  getById(shapeId: string): IShape | undefined {
    const observableShape = this.shapes.get(shapeId);
    return observableShape?.getShape();
  }

  getAll(): IShape[] {
    return Array.from(this.shapes.values()).map((obs) => obs.getShape());
  }

  findBySpecification(specification: ISpecification<IShape>): IShape[] {
    return this.getAll().filter((shape) => specification.isSatisfiedBy(shape));
  }

  size(): number {
    return this.shapes.size;
  }

  clear(): void {
    this.shapes.forEach((shape) => {
      shape.detach(this.warehouse);
    });
    this.shapes.clear();
  }

  sort(comparator: Comparator<IShape>): IShape[] {
    const shapes = this.getAll();
    return shapes.sort((a, b) => comparator.compare(a, b));
  }
}

