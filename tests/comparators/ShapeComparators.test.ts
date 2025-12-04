import { ShapeTriangle } from '../../src/entities/ShapeTriangle.js';
import { Triangle } from '../../src/entities/Triangle.js';
import { Point } from '../../src/entities/Point.js';
import {
  IdComparator,
  NameComparator,
  FirstPointXComparator,
  FirstPointYComparator,
  FirstPointZComparator,
  DistanceFromOriginComparator,
} from '../../src/comparators/ShapeComparators.js';

describe('ShapeComparators', () => {
  describe('IdComparator', () => {
    it('должен сортировать по ID в алфавитном порядке', () => {
      const triangle1 = new ShapeTriangle(
        new Triangle(
          new Point(0, 0, 0, 'p1'),
          new Point(1, 0, 0, 'p2'),
          new Point(0, 1, 0, 'p3'),
          't3',
        ),
        'Triangle',
      );

      const triangle2 = new ShapeTriangle(
        new Triangle(
          new Point(0, 0, 0, 'p4'),
          new Point(1, 0, 0, 'p5'),
          new Point(0, 1, 0, 'p6'),
          't1',
        ),
        'Triangle',
      );

      const comparator = new IdComparator();
      const result = comparator.compare(triangle1, triangle2);

      expect(result).toBeGreaterThan(0);
    });
  });

  describe('NameComparator', () => {
    it('должен сортировать по имени в алфавитном порядке', () => {
      const triangle1 = new ShapeTriangle(
        new Triangle(
          new Point(0, 0, 0, 'p1'),
          new Point(1, 0, 0, 'p2'),
          new Point(0, 1, 0, 'p3'),
          't1',
        ),
        'BTriangle',
      );

      const triangle2 = new ShapeTriangle(
        new Triangle(
          new Point(0, 0, 0, 'p4'),
          new Point(1, 0, 0, 'p5'),
          new Point(0, 1, 0, 'p6'),
          't2',
        ),
        'ATriangle',
      );

      const comparator = new NameComparator();
      const result = comparator.compare(triangle1, triangle2);

      expect(result).toBeGreaterThan(0);
    });
  });

  describe('FirstPointXComparator', () => {
    it('должен сортировать по X координате первой точки', () => {
      const triangle1 = new ShapeTriangle(
        new Triangle(
          new Point(3, 0, 0, 'p1'),
          new Point(4, 0, 0, 'p2'),
          new Point(3, 1, 0, 'p3'),
          't1',
        ),
        'Triangle',
      );

      const triangle2 = new ShapeTriangle(
        new Triangle(
          new Point(1, 0, 0, 'p4'),
          new Point(2, 0, 0, 'p5'),
          new Point(1, 1, 0, 'p6'),
          't2',
        ),
        'Triangle',
      );

      const comparator = new FirstPointXComparator();
      const result = comparator.compare(triangle1, triangle2);

      expect(result).toBeGreaterThan(0);
    });
  });

  describe('FirstPointYComparator', () => {
    it('должен сортировать по Y координате первой точки', () => {
      const triangle1 = new ShapeTriangle(
        new Triangle(
          new Point(0, 3, 0, 'p1'),
          new Point(1, 3, 0, 'p2'),
          new Point(0, 4, 0, 'p3'),
          't1',
        ),
        'Triangle',
      );

      const triangle2 = new ShapeTriangle(
        new Triangle(
          new Point(0, 1, 0, 'p4'),
          new Point(1, 1, 0, 'p5'),
          new Point(0, 2, 0, 'p6'),
          't2',
        ),
        'Triangle',
      );

      const comparator = new FirstPointYComparator();
      const result = comparator.compare(triangle1, triangle2);

      expect(result).toBeGreaterThan(0);
    });
  });

  describe('FirstPointZComparator', () => {
    it('должен сортировать по Z координате первой точки', () => {
      const triangle1 = new ShapeTriangle(
        new Triangle(
          new Point(0, 0, 3, 'p1'),
          new Point(1, 0, 3, 'p2'),
          new Point(0, 1, 3, 'p3'),
          't1',
        ),
        'Triangle',
      );

      const triangle2 = new ShapeTriangle(
        new Triangle(
          new Point(0, 0, 1, 'p4'),
          new Point(1, 0, 1, 'p5'),
          new Point(0, 1, 1, 'p6'),
          't2',
        ),
        'Triangle',
      );

      const comparator = new FirstPointZComparator();
      const result = comparator.compare(triangle1, triangle2);

      expect(result).toBeGreaterThan(0);
    });
  });

  describe('DistanceFromOriginComparator', () => {
    it('должен сортировать по расстоянию от начала координат', () => {
      const triangle1 = new ShapeTriangle(
        new Triangle(
          new Point(3, 3, 0, 'p1'),
          new Point(4, 3, 0, 'p2'),
          new Point(3, 4, 0, 'p3'),
          't1',
        ),
        'Triangle',
      );

      const triangle2 = new ShapeTriangle(
        new Triangle(
          new Point(1, 1, 0, 'p4'),
          new Point(2, 1, 0, 'p5'),
          new Point(1, 2, 0, 'p6'),
          't2',
        ),
        'Triangle',
      );

      const comparator = new DistanceFromOriginComparator();
      const result = comparator.compare(triangle1, triangle2);

      expect(result).toBeGreaterThan(0);
    });
  });
});

