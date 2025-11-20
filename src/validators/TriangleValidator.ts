import { Triangle } from '../entities/Triangle.js';
import { Point } from '../entities/Point.js';
import { ValidationException } from '../exceptions/ValidationException.js';
import { EPSILON } from '../utils/constants.js';

export class TriangleValidator {
  validate(triangle: Triangle): void {
    const { point1, point2, point3 } = triangle;
    const area = this.calculateArea(point1, point2, point3);
    if (Math.abs(area) < EPSILON) {
      throw new ValidationException('Points are collinear, cannot form a triangle');
    }
  }

  private calculateArea(p1: Point, p2: Point, p3: Point): number {
    return Math.abs(
      (p1.x * (p2.y - p3.y) + p2.x * (p3.y - p1.y) + p3.x * (p1.y - p2.y)) / 2,
    );
  }
}

