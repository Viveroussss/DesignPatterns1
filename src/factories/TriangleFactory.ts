import { Triangle } from '../entities/Triangle.js';
import { Point } from '../entities/Point.js';
import { TriangleValidator } from '../validators/TriangleValidator.js';
import { PointFactory } from './PointFactory.js';

export class TriangleFactory {
  private static validator: TriangleValidator = new TriangleValidator();

  static create(
    point1: Point,
    point2: Point,
    point3: Point,
    id: string = '',
  ): Triangle {
    const triangle = new Triangle(point1, point2, point3, id);
    TriangleFactory.validator.validate(triangle);
    return triangle;
  }

  static createFromString(data: string, id: string = ''): Triangle {
    const parts = data.trim().split(/\s+/);
    if (parts.length < 6) {
      throw new Error('Insufficient data for Triangle creation');
    }
    const point1 = PointFactory.createFromString(
      `${parts[0]} ${parts[1]} ${parts[2] || '0'}`,
    );
    const point2 = PointFactory.createFromString(
      `${parts[3]} ${parts[4]} ${parts[5] || '0'}`,
    );
    const point3 = PointFactory.createFromString(
      `${parts[6] || '0'} ${parts[7] || '0'} ${parts[8] || '0'}`,
    );
    return TriangleFactory.create(point1, point2, point3, id);
  }
}

