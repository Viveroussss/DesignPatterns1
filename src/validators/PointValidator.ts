import { Point } from '../entities/Point.js';
import { ValidationException } from '../exceptions/ValidationException.js';

export class PointValidator {
  validate(point: Point): void {
    if (Number.isNaN(point.x) || Number.isNaN(point.y) || Number.isNaN(point.z)) {
      throw new ValidationException('Point coordinates cannot be NaN');
    }
    if (!Number.isFinite(point.x) || !Number.isFinite(point.y) || !Number.isFinite(point.z)) {
      throw new ValidationException('Point coordinates must be finite numbers');
    }
  }
}

