import { Triangle } from './Triangle.js';
import { IShape } from '../interfaces/IShape.js';
import { Point } from './Point.js';
import { TriangleService } from '../services/TriangleService.js';

export class ShapeTriangle implements IShape {
  readonly id: string;

  readonly name: string;

  private readonly triangle: Triangle;

  private readonly triangleService: TriangleService;

  constructor(triangle: Triangle, name: string = 'Triangle') {
    this.triangle = triangle;
    this.id = triangle.id;
    this.name = name;
    this.triangleService = new TriangleService();
  }

  getFirstPoint(): Point {
    return this.triangle.point1;
  }

  getArea(): number {
    return this.triangleService.calculateArea(this.triangle);
  }

  getPerimeter(): number {
    return this.triangleService.calculatePerimeter(this.triangle);
  }

  getDistanceFromOrigin(): number {
    const firstPoint = this.getFirstPoint();
    return Math.sqrt(firstPoint.x ** 2 + firstPoint.y ** 2 + firstPoint.z ** 2);
  }

  getTriangle(): Triangle {
    return this.triangle;
  }
}

