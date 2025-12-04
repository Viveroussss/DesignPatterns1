import { ShapeTriangle } from '../../src/entities/ShapeTriangle.js';
import { ShapePyramid } from '../../src/entities/ShapePyramid.js';
import { Triangle } from '../../src/entities/Triangle.js';
import { Pyramid } from '../../src/entities/Pyramid.js';
import { Point } from '../../src/entities/Point.js';
import {
  IdSpecification,
  NameSpecification,
  FirstQuadrantSpecification,
  AreaRangeSpecification,
  VolumeRangeSpecification,
  PerimeterRangeSpecification,
  DistanceFromOriginSpecification,
  AndSpecification,
  OrSpecification,
  NotSpecification,
} from '../../src/repository/ShapeSpecifications.js';
import { Warehouse } from '../../src/warehouse/Warehouse.js';

describe('ShapeSpecifications', () => {
  let warehouse: Warehouse;

  beforeEach(() => {
    warehouse = Warehouse.getInstance();
    warehouse.clear();
  });

  describe('IdSpecification', () => {
    it('должен находить фигуру по ID', () => {
      const triangle = new ShapeTriangle(
        new Triangle(
          new Point(0, 0, 0, 'p1'),
          new Point(1, 0, 0, 'p2'),
          new Point(0, 1, 0, 'p3'),
          't1',
        ),
        'Triangle1',
      );

      const spec = new IdSpecification('t1');
      expect(spec.isSatisfiedBy(triangle)).toBe(true);

      const spec2 = new IdSpecification('t2');
      expect(spec2.isSatisfiedBy(triangle)).toBe(false);
    });
  });

  describe('NameSpecification', () => {
    it('должен находить фигуру по имени', () => {
      const triangle = new ShapeTriangle(
        new Triangle(
          new Point(0, 0, 0, 'p1'),
          new Point(1, 0, 0, 'p2'),
          new Point(0, 1, 0, 'p3'),
          't1',
        ),
        'Triangle1',
      );

      const spec = new NameSpecification('Triangle1');
      expect(spec.isSatisfiedBy(triangle)).toBe(true);

      const spec2 = new NameSpecification('Triangle2');
      expect(spec2.isSatisfiedBy(triangle)).toBe(false);
    });
  });

  describe('FirstQuadrantSpecification', () => {
    it('должен находить фигуры в первом квадранте', () => {
      const triangle1 = new ShapeTriangle(
        new Triangle(
          new Point(1, 1, 0, 'p1'),
          new Point(2, 1, 0, 'p2'),
          new Point(1, 2, 0, 'p3'),
          't1',
        ),
        'Triangle1',
      );

      const triangle2 = new ShapeTriangle(
        new Triangle(
          new Point(-1, -1, 0, 'p4'),
          new Point(-2, -1, 0, 'p5'),
          new Point(-1, -2, 0, 'p6'),
          't2',
        ),
        'Triangle2',
      );

      const spec = new FirstQuadrantSpecification();
      expect(spec.isSatisfiedBy(triangle1)).toBe(true);
      expect(spec.isSatisfiedBy(triangle2)).toBe(false);
    });
  });

  describe('AreaRangeSpecification', () => {
    it('должен находить фигуры по диапазону площади', () => {
      const triangle = new ShapeTriangle(
        new Triangle(
          new Point(0, 0, 0, 'p1'),
          new Point(1, 0, 0, 'p2'),
          new Point(0, 1, 0, 'p3'),
          't1',
        ),
        'Triangle1',
      );

      warehouse.updateShapeData(triangle);

      const spec = new AreaRangeSpecification(0, 1, warehouse);
      expect(spec.isSatisfiedBy(triangle)).toBe(true);

      const spec2 = new AreaRangeSpecification(10, 20, warehouse);
      expect(spec2.isSatisfiedBy(triangle)).toBe(false);
    });
  });

  describe('VolumeRangeSpecification', () => {
    it('должен находить фигуры по диапазону объема', () => {
      const pyramid = new ShapePyramid(
        new Pyramid(
          new Point(0, 0, 0, 'bp1'),
          new Point(2, 0, 0, 'bp2'),
          new Point(2, 2, 0, 'bp3'),
          new Point(0, 2, 0, 'bp4'),
          new Point(1, 1, 3, 'ap1'),
          'py1',
        ),
        'Pyramid1',
      );

      warehouse.updateShapeData(pyramid);

      const volume = warehouse.getVolume('py1');
      if (volume !== undefined) {
        const spec = new VolumeRangeSpecification(0, volume + 1, warehouse);
        expect(spec.isSatisfiedBy(pyramid)).toBe(true);
      }
    });
  });

  describe('PerimeterRangeSpecification', () => {
    it('должен находить фигуры по диапазону периметра', () => {
      const triangle = new ShapeTriangle(
        new Triangle(
          new Point(0, 0, 0, 'p1'),
          new Point(1, 0, 0, 'p2'),
          new Point(0, 1, 0, 'p3'),
          't1',
        ),
        'Triangle1',
      );

      warehouse.updateShapeData(triangle);

      const perimeter = warehouse.getPerimeter('t1');
      if (perimeter !== undefined) {
        const spec = new PerimeterRangeSpecification(0, perimeter + 1, warehouse);
        expect(spec.isSatisfiedBy(triangle)).toBe(true);
      }
    });
  });

  describe('DistanceFromOriginSpecification', () => {
    it('должен находить фигуры по расстоянию от начала координат', () => {
      const triangle1 = new ShapeTriangle(
        new Triangle(
          new Point(1, 1, 0, 'p1'),
          new Point(2, 1, 0, 'p2'),
          new Point(1, 2, 0, 'p3'),
          't1',
        ),
        'Triangle1',
      );

      const triangle2 = new ShapeTriangle(
        new Triangle(
          new Point(10, 10, 0, 'p4'),
          new Point(11, 10, 0, 'p5'),
          new Point(10, 11, 0, 'p6'),
          't2',
        ),
        'Triangle2',
      );

      const spec = new DistanceFromOriginSpecification(0, 5);
      expect(spec.isSatisfiedBy(triangle1)).toBe(true);
      expect(spec.isSatisfiedBy(triangle2)).toBe(false);
    });
  });

  describe('Композитные спецификации', () => {
    it('должен работать AndSpecification', () => {
      const triangle = new ShapeTriangle(
        new Triangle(
          new Point(1, 1, 0, 'p1'),
          new Point(2, 1, 0, 'p2'),
          new Point(1, 2, 0, 'p3'),
          't1',
        ),
        'Triangle1',
      );

      const idSpec = new IdSpecification('t1');
      const nameSpec = new NameSpecification('Triangle1');
      const andSpec = new AndSpecification(idSpec, nameSpec);

      expect(andSpec.isSatisfiedBy(triangle)).toBe(true);

      const nameSpec2 = new NameSpecification('Triangle2');
      const andSpec2 = new AndSpecification(idSpec, nameSpec2);
      expect(andSpec2.isSatisfiedBy(triangle)).toBe(false);
    });

    it('должен работать OrSpecification', () => {
      const triangle = new ShapeTriangle(
        new Triangle(
          new Point(1, 1, 0, 'p1'),
          new Point(2, 1, 0, 'p2'),
          new Point(1, 2, 0, 'p3'),
          't1',
        ),
        'Triangle1',
      );

      const idSpec = new IdSpecification('t1');
      const nameSpec = new NameSpecification('Triangle2');
      const orSpec = new OrSpecification(idSpec, nameSpec);

      expect(orSpec.isSatisfiedBy(triangle)).toBe(true);
    });

    it('должен работать NotSpecification', () => {
      const triangle = new ShapeTriangle(
        new Triangle(
          new Point(1, 1, 0, 'p1'),
          new Point(2, 1, 0, 'p2'),
          new Point(1, 2, 0, 'p3'),
          't1',
        ),
        'Triangle1',
      );

      const idSpec = new IdSpecification('t1');
      const notSpec = new NotSpecification(idSpec);

      expect(notSpec.isSatisfiedBy(triangle)).toBe(false);

      const idSpec2 = new IdSpecification('t2');
      const notSpec2 = new NotSpecification(idSpec2);
      expect(notSpec2.isSatisfiedBy(triangle)).toBe(true);
    });
  });
});

