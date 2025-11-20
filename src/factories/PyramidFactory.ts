import { Pyramid } from '../entities/Pyramid.js';
import { PyramidValidator } from '../validators/PyramidValidator.js';
import { PointFactory } from './PointFactory.js';
import { Point } from '../entities/Point.js';

export class PyramidFactory {
  private static validator: PyramidValidator = new PyramidValidator();

  static create(
    base1: Point,
    base2: Point,
    base3: Point,
    base4: Point,
    apex: Point,
    id: string = '',
  ): Pyramid {
    const pyramid = new Pyramid(base1, base2, base3, base4, apex, id);
    PyramidFactory.validator.validate(pyramid);
    return pyramid;
  }

  static createFromString(data: string, id: string = ''): Pyramid {
    const parts = data.trim().split(/\s+/);
    if (parts.length < 12) {
      throw new Error('Insufficient data for Pyramid creation');
    }
    const base1 = PointFactory.createFromString(
      `${parts[0]} ${parts[1]} ${parts[2]}`,
    );
    const base2 = PointFactory.createFromString(
      `${parts[3]} ${parts[4]} ${parts[5]}`,
    );
    const base3 = PointFactory.createFromString(
      `${parts[6]} ${parts[7]} ${parts[8]}`,
    );
    const base4 = PointFactory.createFromString(
      `${parts[9]} ${parts[10]} ${parts[11]}`,
    );
    const apex = PointFactory.createFromString(
      `${parts[12] || '0'} ${parts[13] || '0'} ${parts[14] || '0'}`,
    );
    return PyramidFactory.create(base1, base2, base3, base4, apex, id);
  }
}

