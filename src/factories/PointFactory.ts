import { Point } from '../entities/Point.js';
import { PointValidator } from '../validators/PointValidator.js';

export class PointFactory {
  private static validator: PointValidator = new PointValidator();

  static create(x: number, y: number, z: number = 0, id: string = ''): Point {
    const point = new Point(x, y, z, id);
    PointFactory.validator.validate(point);
    return point;
  }

  static createFromString(data: string, id: string = ''): Point {
    const parts = data.trim().split(/\s+/);
    if (parts.length < 2) {
      throw new Error('Insufficient data for Point creation');
    }
    const x = parseFloat(parts[0]);
    const y = parseFloat(parts[1]);
    const z = parts.length >= 3 ? parseFloat(parts[2]) : 0;
    return PointFactory.create(x, y, z, id);
  }
}

