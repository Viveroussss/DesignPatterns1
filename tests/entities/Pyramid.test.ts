import { Pyramid } from '../../src/entities/Pyramid.js';
import { Point } from '../../src/entities/Point.js';
import { PyramidFactory } from '../../src/factories/PyramidFactory.js';
import { PyramidService } from '../../src/services/PyramidService.js';
import { PyramidValidator } from '../../src/validators/PyramidValidator.js';
import { ValidationException } from '../../src/exceptions/ValidationException.js';

describe('Pyramid', () => {
  describe('Pyramid creation', () => {
    it('should create a pyramid with base and apex points', () => {
      const base1 = new Point(0, 0, 0);
      const base2 = new Point(4, 0, 0);
      const base3 = new Point(4, 4, 0);
      const base4 = new Point(0, 4, 0);
      const apex = new Point(2, 2, 5);
      const pyramid = new Pyramid(base1, base2, base3, base4, apex, 'pyramid1');
      expect(pyramid.base1).toBe(base1);
      expect(pyramid.base2).toBe(base2);
      expect(pyramid.base3).toBe(base3);
      expect(pyramid.base4).toBe(base4);
      expect(pyramid.apex).toBe(apex);
      expect(pyramid.id).toBe('pyramid1');
    });
  });

  describe('PyramidService - Volume and Surface Area', () => {
    let pyramidService: PyramidService;

    beforeEach(() => {
      pyramidService = new PyramidService();
    });

    it('should calculate base area correctly', () => {
      const base1 = new Point(0, 0, 0);
      const base2 = new Point(4, 0, 0);
      const base3 = new Point(4, 4, 0);
      const base4 = new Point(0, 4, 0);
      const apex = new Point(2, 2, 5);
      const pyramid = new Pyramid(base1, base2, base3, base4, apex);
      const baseArea = pyramidService.calculateBaseArea(pyramid);
      expect(baseArea).toBeCloseTo(16, 5);
    });

    it('should calculate height correctly', () => {
      const base1 = new Point(0, 0, 0);
      const base2 = new Point(4, 0, 0);
      const base3 = new Point(4, 4, 0);
      const base4 = new Point(0, 4, 0);
      const apex = new Point(2, 2, 5);
      const pyramid = new Pyramid(base1, base2, base3, base4, apex);
      const height = pyramidService.calculateHeight(pyramid);
      expect(height).toBeCloseTo(5, 5);
    });

    it('should calculate volume correctly', () => {
      const base1 = new Point(0, 0, 0);
      const base2 = new Point(4, 0, 0);
      const base3 = new Point(4, 4, 0);
      const base4 = new Point(0, 4, 0);
      const apex = new Point(2, 2, 5);
      const pyramid = new Pyramid(base1, base2, base3, base4, apex);
      const volume = pyramidService.calculateVolume(pyramid);
      expect(volume).toBeCloseTo(80 / 3, 5);
    });

    it('should calculate surface area correctly', () => {
      const base1 = new Point(0, 0, 0);
      const base2 = new Point(4, 0, 0);
      const base3 = new Point(4, 4, 0);
      const base4 = new Point(0, 4, 0);
      const apex = new Point(2, 2, 5);
      const pyramid = new Pyramid(base1, base2, base3, base4, apex);
      const surfaceArea = pyramidService.calculateSurfaceArea(pyramid);
      expect(surfaceArea).toBeGreaterThan(16);
    });
  });

  describe('PyramidService - Type checking', () => {
    let pyramidService: PyramidService;

    beforeEach(() => {
      pyramidService = new PyramidService();
    });

    it('should identify valid pyramid', () => {
      const base1 = new Point(0, 0, 0);
      const base2 = new Point(4, 0, 0);
      const base3 = new Point(4, 4, 0);
      const base4 = new Point(0, 4, 0);
      const apex = new Point(2, 2, 5);
      const pyramid = new Pyramid(base1, base2, base3, base4, apex);
      expect(pyramidService.isPyramid(pyramid)).toBe(true);
    });

    it('should identify base on XY plane', () => {
      const base1 = new Point(0, 0, 0);
      const base2 = new Point(4, 0, 0);
      const base3 = new Point(4, 4, 0);
      const base4 = new Point(0, 4, 0);
      const apex = new Point(2, 2, 5);
      const pyramid = new Pyramid(base1, base2, base3, base4, apex);
      expect(pyramidService.isBaseOnCoordinatePlane(pyramid, 'xy')).toBe(true);
    });

    it('should identify base on XZ plane', () => {
      const base1 = new Point(0, 0, 0);
      const base2 = new Point(4, 0, 0);
      const base3 = new Point(4, 0, 4);
      const base4 = new Point(0, 0, 4);
      const apex = new Point(2, 5, 2);
      const pyramid = new Pyramid(base1, base2, base3, base4, apex);
      expect(pyramidService.isBaseOnCoordinatePlane(pyramid, 'xz')).toBe(true);
    });

    it('should identify base on YZ plane', () => {
      const base1 = new Point(0, 0, 0);
      const base2 = new Point(0, 4, 0);
      const base3 = new Point(0, 4, 4);
      const base4 = new Point(0, 0, 4);
      const apex = new Point(5, 2, 2);
      const pyramid = new Pyramid(base1, base2, base3, base4, apex);
      expect(pyramidService.isBaseOnCoordinatePlane(pyramid, 'yz')).toBe(true);
    });

    it('should calculate volume ratio after plane cut', () => {
      const base1 = new Point(0, 0, 0);
      const base2 = new Point(4, 0, 0);
      const base3 = new Point(4, 4, 0);
      const base4 = new Point(0, 4, 0);
      const apex = new Point(2, 2, 5);
      const pyramid = new Pyramid(base1, base2, base3, base4, apex);
      const ratio = pyramidService.calculateVolumeRatioAfterPlaneCut(pyramid, 'xy', 2.5);
      expect(ratio).toBeGreaterThan(0);
      expect(ratio).toBeLessThanOrEqual(1);
    });
  });

  describe('PyramidService - Axis intersection', () => {
    let pyramidService: PyramidService;

    beforeEach(() => {
      pyramidService = new PyramidService();
    });

    it('should identify intersection with only x-axis at distance', () => {
      const base1 = new Point(1, 5, 10);
      const base2 = new Point(3, 5, 10);
      const base3 = new Point(3, 5, 12);
      const base4 = new Point(1, 5, 12);
      const apex = new Point(2, 5, 15);
      const pyramid = new Pyramid(base1, base2, base3, base4, apex);
      expect(pyramidService.intersectsOnlyOneAxisAtDistance(pyramid, 'x', 1.5)).toBe(true);
    });

    it('should identify intersection with only z-axis at distance', () => {
      const base1 = new Point(5, 5, 1);
      const base2 = new Point(7, 5, 1);
      const base3 = new Point(7, 5, 3);
      const base4 = new Point(5, 5, 3);
      const apex = new Point(6, 5, 5);
      const pyramid = new Pyramid(base1, base2, base3, base4, apex);
      expect(pyramidService.intersectsOnlyOneAxisAtDistance(pyramid, 'z', 2)).toBe(true);
    });

    it('should return false if intersects multiple axes', () => {
      const base1 = new Point(1, 1, 0);
      const base2 = new Point(3, 1, 0);
      const base3 = new Point(3, 3, 0);
      const base4 = new Point(1, 3, 0);
      const apex = new Point(2, 2, 5);
      const pyramid = new Pyramid(base1, base2, base3, base4, apex);
      expect(pyramidService.intersectsOnlyOneAxisAtDistance(pyramid, 'x', 1.5)).toBe(false);
    });
  });

  describe('PyramidFactory', () => {
    it('should create pyramid from string', () => {
      const pyramid = PyramidFactory.createFromString(
        '0.0 0.0 0.0 4.0 0.0 0.0 4.0 4.0 0.0 0.0 4.0 0.0 2.0 2.0 5.0',
        'p1',
      );
      expect(pyramid.id).toBe('p1');
      expect(pyramid.base1.x).toBe(0);
      expect(pyramid.apex.z).toBe(5);
    });

    it('should throw error for insufficient data', () => {
      expect(() => {
        PyramidFactory.createFromString('1.0 2.0 3.0 4.0 5.0', 'p1');
      }).toThrow();
    });
  });

  describe('PyramidValidator', () => {
    it('should validate valid pyramid', () => {
      const validator = new PyramidValidator();
      const base1 = new Point(0, 0, 0);
      const base2 = new Point(4, 0, 0);
      const base3 = new Point(4, 4, 0);
      const base4 = new Point(0, 4, 0);
      const apex = new Point(2, 2, 5);
      const pyramid = new Pyramid(base1, base2, base3, base4, apex);
      expect(() => {
        validator.validate(pyramid);
      }).not.toThrow();
    });

    it('should throw ValidationException for invalid base', () => {
      const validator = new PyramidValidator();
      const base1 = new Point(0, 0, 0);
      const base2 = new Point(0, 0, 0);
      const base3 = new Point(0, 0, 0);
      const base4 = new Point(0, 0, 0);
      const apex = new Point(2, 2, 5);
      const pyramid = new Pyramid(base1, base2, base3, base4, apex);
      expect(() => {
        validator.validate(pyramid);
      }).toThrow(ValidationException);
    });
  });
});

