import { Pyramid } from '../entities/Pyramid.js';
import { Point } from '../entities/Point.js';
import { ValidationException } from '../exceptions/ValidationException.js';
import { EPSILON } from '../utils/constants.js';

export class PyramidValidator {
  validate(pyramid: Pyramid): void {
    const {
      base1, base2, base3, base4, apex,
    } = pyramid;
    const basePoints = [base1, base2, base3, base4];
    const baseArea = this.calculateBaseArea(basePoints);
    if (baseArea < EPSILON) {
      throw new ValidationException('Base points do not form a valid quadrilateral');
    }
    const height = this.calculateHeight(basePoints, apex);
    if (Math.abs(height) < EPSILON) {
      throw new ValidationException('Apex is coplanar with base, cannot form a pyramid');
    }
  }

  private calculateBaseArea(points: Point[]): number {
    if (points.length !== 4) {
      return 0;
    }
    const [p1, p2, p3, p4] = points;
    const area1 = Math.abs(
      (p1.x * (p2.y - p3.y) + p2.x * (p3.y - p1.y) + p3.x * (p1.y - p2.y)) / 2,
    );
    const area2 = Math.abs(
      (p1.x * (p3.y - p4.y) + p3.x * (p4.y - p1.y) + p4.x * (p1.y - p3.y)) / 2,
    );
    return area1 + area2;
  }

  private calculateHeight(basePoints: Point[], apex: Point): number {
    const baseZ = basePoints[0].z;
    return Math.abs(apex.z - baseZ);
  }
}

