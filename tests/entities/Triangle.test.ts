import { Triangle } from '../../src/entities/Triangle.js';
import { Point } from '../../src/entities/Point.js';
import { TriangleFactory } from '../../src/factories/TriangleFactory.js';
import { TriangleService } from '../../src/services/TriangleService.js';
import { TriangleValidator } from '../../src/validators/TriangleValidator.js';
import { ValidationException } from '../../src/exceptions/ValidationException.js';

describe('Triangle', () => {
  describe('Triangle creation', () => {
    it('should create a triangle with three points', () => {
      const point1 = new Point(0, 0, 0);
      const point2 = new Point(3, 0, 0);
      const point3 = new Point(0, 4, 0);
      const triangle = new Triangle(point1, point2, point3, 'triangle1');
      expect(triangle.point1).toBe(point1);
      expect(triangle.point2).toBe(point2);
      expect(triangle.point3).toBe(point3);
      expect(triangle.id).toBe('triangle1');
    });
  });

  describe('TriangleService - Area and Perimeter', () => {
    let triangleService: TriangleService;

    beforeEach(() => {
      triangleService = new TriangleService();
    });

    it('should calculate area of right triangle correctly', () => {
      const point1 = new Point(0, 0, 0);
      const point2 = new Point(3, 0, 0);
      const point3 = new Point(0, 4, 0);
      const triangle = new Triangle(point1, point2, point3);
      const area = triangleService.calculateArea(triangle);
      expect(area).toBeCloseTo(6, 5);
    });

    it('should calculate perimeter correctly', () => {
      const point1 = new Point(0, 0, 0);
      const point2 = new Point(3, 0, 0);
      const point3 = new Point(0, 4, 0);
      const triangle = new Triangle(point1, point2, point3);
      const perimeter = triangleService.calculatePerimeter(triangle);
      expect(perimeter).toBeCloseTo(12, 5);
    });

    it('should return zero area for collinear points', () => {
      const point1 = new Point(0, 0, 0);
      const point2 = new Point(1, 0, 0);
      const point3 = new Point(2, 0, 0);
      const triangle = new Triangle(point1, point2, point3);
      const area = triangleService.calculateArea(triangle);
      expect(area).toBeCloseTo(0, 5);
    });
  });

  describe('TriangleService - Type checking', () => {
    let triangleService: TriangleService;

    beforeEach(() => {
      triangleService = new TriangleService();
    });

    it('should identify collinear points', () => {
      const point1 = new Point(0, 0, 0);
      const point2 = new Point(1, 0, 0);
      const point3 = new Point(2, 0, 0);
      const triangle = new Triangle(point1, point2, point3);
      expect(triangleService.isCollinear(triangle)).toBe(true);
    });

    it('should identify non-collinear points', () => {
      const point1 = new Point(0, 0, 0);
      const point2 = new Point(3, 0, 0);
      const point3 = new Point(0, 4, 0);
      const triangle = new Triangle(point1, point2, point3);
      expect(triangleService.isCollinear(triangle)).toBe(false);
    });

    it('should identify right-angled triangle', () => {
      const point1 = new Point(0, 0, 0);
      const point2 = new Point(3, 0, 0);
      const point3 = new Point(0, 4, 0);
      const triangle = new Triangle(point1, point2, point3);
      expect(triangleService.isRightAngled(triangle)).toBe(true);
    });

    it('should identify non-right-angled triangle', () => {
      const point1 = new Point(0, 0, 0);
      const point2 = new Point(2, 0, 0);
      const point3 = new Point(1, 2, 0);
      const triangle = new Triangle(point1, point2, point3);
      expect(triangleService.isRightAngled(triangle)).toBe(false);
    });

    it('should identify isosceles triangle', () => {
      const point1 = new Point(0, 0, 0);
      const point2 = new Point(4, 0, 0);
      const point3 = new Point(2, 3, 0);
      const triangle = new Triangle(point1, point2, point3);
      expect(triangleService.isIsosceles(triangle)).toBe(true);
    });

    it('should identify equilateral triangle', () => {
      const point1 = new Point(0, 0, 0);
      const point2 = new Point(2, 0, 0);
      const point3 = new Point(1, Math.sqrt(3), 0);
      const triangle = new Triangle(point1, point2, point3);
      expect(triangleService.isEquilateral(triangle)).toBe(true);
    });

    it('should identify acute triangle', () => {
      const point1 = new Point(0, 0, 0);
      const point2 = new Point(2, 0, 0);
      const point3 = new Point(1, 1, 0);
      const triangle = new Triangle(point1, point2, point3);
      expect(triangleService.isAcute(triangle)).toBe(true);
    });

    it('should identify obtuse triangle', () => {
      const point1 = new Point(0, 0, 0);
      const point2 = new Point(1, 0, 0);
      const point3 = new Point(0.5, 0.1, 0);
      const triangle = new Triangle(point1, point2, point3);
      expect(triangleService.isObtuse(triangle)).toBe(true);
    });
  });

  describe('TriangleService - Axis intersection', () => {
    let triangleService: TriangleService;

    beforeEach(() => {
      triangleService = new TriangleService();
    });

    it('should identify intersection with only x-axis at distance', () => {
      const point1 = new Point(1, 5, 0);
      const point2 = new Point(3, 5, 0);
      const point3 = new Point(2, 5, 0);
      const triangle = new Triangle(point1, point2, point3);
      expect(triangleService.intersectsOnlyOneAxisAtDistance(triangle, 'x', 1.5)).toBe(true);
    });

    it('should identify intersection with only y-axis at distance', () => {
      const point1 = new Point(5, 1, 0);
      const point2 = new Point(5, 3, 0);
      const point3 = new Point(5, 2, 0);
      const triangle = new Triangle(point1, point2, point3);
      expect(triangleService.intersectsOnlyOneAxisAtDistance(triangle, 'y', 1.5)).toBe(true);
    });

    it('should return false if intersects multiple axes', () => {
      const point1 = new Point(1, 1, 0);
      const point2 = new Point(3, 3, 0);
      const point3 = new Point(2, 2, 0);
      const triangle = new Triangle(point1, point2, point3);
      expect(triangleService.intersectsOnlyOneAxisAtDistance(triangle, 'x', 1.5)).toBe(false);
    });
  });

  describe('TriangleFactory', () => {
    it('should create triangle from string', () => {
      const triangle = TriangleFactory.createFromString(
        '0.0 0.0 0.0 3.0 0.0 0.0 0.0 4.0 0.0',
        't1',
      );
      expect(triangle.id).toBe('t1');
      expect(triangle.point1.x).toBe(0);
      expect(triangle.point2.x).toBe(3);
      expect(triangle.point3.y).toBe(4);
    });

    it('should throw error for insufficient data', () => {
      expect(() => {
        TriangleFactory.createFromString('1.0 2.0 3.0 4.0 5.0', 't1');
      }).toThrow();
    });
  });

  describe('TriangleValidator', () => {
    it('should validate valid triangle', () => {
      const validator = new TriangleValidator();
      const point1 = new Point(0, 0, 0);
      const point2 = new Point(3, 0, 0);
      const point3 = new Point(0, 4, 0);
      const triangle = new Triangle(point1, point2, point3);
      expect(() => {
        validator.validate(triangle);
      }).not.toThrow();
    });

    it('should throw ValidationException for collinear points', () => {
      const validator = new TriangleValidator();
      const point1 = new Point(0, 0, 0);
      const point2 = new Point(1, 0, 0);
      const point3 = new Point(2, 0, 0);
      const triangle = new Triangle(point1, point2, point3);
      expect(() => {
        validator.validate(triangle);
      }).toThrow(ValidationException);
    });
  });
});

