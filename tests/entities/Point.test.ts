import { Point } from '../../src/entities/Point.js';
import { PointFactory } from '../../src/factories/PointFactory.js';
import { PointValidator } from '../../src/validators/PointValidator.js';
import { ValidationException } from '../../src/exceptions/ValidationException.js';

describe('Point', () => {
  describe('Point creation', () => {
    it('should create a point with valid coordinates', () => {
      const point = new Point(1, 2, 3, 'point1');
      expect(point.x).toBe(1);
      expect(point.y).toBe(2);
      expect(point.z).toBe(3);
      expect(point.id).toBe('point1');
    });

    it('should create a point with default z coordinate', () => {
      const point = new Point(1, 2);
      expect(point.x).toBe(1);
      expect(point.y).toBe(2);
      expect(point.z).toBe(0);
    });

    it('should create a point with default id', () => {
      const point = new Point(1, 2, 3);
      expect(point.id).toBe('');
    });
  });

  describe('Point distance calculation', () => {
    it('should calculate distance between two points correctly', () => {
      const point1 = new Point(0, 0, 0);
      const point2 = new Point(3, 4, 0);
      const distance = point1.distanceTo(point2);
      expect(distance).toBeCloseTo(5, 5);
    });

    it('should calculate distance in 3D space', () => {
      const point1 = new Point(0, 0, 0);
      const point2 = new Point(1, 1, 1);
      const distance = point1.distanceTo(point2);
      expect(distance).toBeCloseTo(Math.sqrt(3), 5);
    });

    it('should return zero distance for same point', () => {
      const point1 = new Point(1, 2, 3);
      const point2 = new Point(1, 2, 3);
      const distance = point1.distanceTo(point2);
      expect(distance).toBe(0);
    });
  });

  describe('PointFactory', () => {
    it('should create point from factory with valid data', () => {
      const point = PointFactory.create(1, 2, 3, 'test');
      expect(point.x).toBe(1);
      expect(point.y).toBe(2);
      expect(point.z).toBe(3);
      expect(point.id).toBe('test');
    });

    it('should create point from string', () => {
      const point = PointFactory.createFromString('1.0 2.0 3.0', 'p1');
      expect(point.x).toBe(1);
      expect(point.y).toBe(2);
      expect(point.z).toBe(3);
      expect(point.id).toBe('p1');
    });

    it('should create point from string with default z', () => {
      const point = PointFactory.createFromString('1.0 2.0', 'p1');
      expect(point.x).toBe(1);
      expect(point.y).toBe(2);
      expect(point.z).toBe(0);
    });

    it('should throw error for insufficient data', () => {
      expect(() => {
        PointFactory.createFromString('1.0', 'p1');
      }).toThrow();
    });
  });

  describe('PointValidator', () => {
    it('should validate point with valid coordinates', () => {
      const validator = new PointValidator();
      const point = new Point(1, 2, 3);
      expect(() => {
        validator.validate(point);
      }).not.toThrow();
    });

    it('should throw ValidationException for NaN coordinates', () => {
      const validator = new PointValidator();
      const point = new Point(NaN, 2, 3);
      expect(() => {
        validator.validate(point);
      }).toThrow(ValidationException);
    });

    it('should throw ValidationException for infinite coordinates', () => {
      const validator = new PointValidator();
      const point = new Point(Infinity, 2, 3);
      expect(() => {
        validator.validate(point);
      }).toThrow(ValidationException);
    });
  });
});

