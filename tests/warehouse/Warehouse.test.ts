import { Warehouse } from '../../src/warehouse/Warehouse.js';
import { ShapeTriangle } from '../../src/entities/ShapeTriangle.js';
import { ShapePyramid } from '../../src/entities/ShapePyramid.js';
import { Triangle } from '../../src/entities/Triangle.js';
import { Pyramid } from '../../src/entities/Pyramid.js';
import { Point } from '../../src/entities/Point.js';
import { ObservableShape } from '../../src/entities/ObservableShape.js';

describe('Warehouse', () => {
  let warehouse: Warehouse;

  beforeEach(() => {
    warehouse = Warehouse.getInstance();
    warehouse.clear();
  });

  describe('Singleton pattern', () => {
    it('должен возвращать один и тот же экземпляр', () => {
      const instance1 = Warehouse.getInstance();
      const instance2 = Warehouse.getInstance();

      expect(instance1).toBe(instance2);
    });
  });

  describe('Хранение данных', () => {
    it('должен хранить площадь треугольника', () => {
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

      const area = warehouse.getArea('t1');
      expect(area).toBeDefined();
      expect(area).toBeCloseTo(0.5, 5);
    });

    it('должен хранить периметр треугольника', () => {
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
      expect(perimeter).toBeDefined();
      expect(perimeter).toBeGreaterThan(0);
    });

    it('должен хранить объем пирамиды', () => {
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
      expect(volume).toBeDefined();
      expect(volume).toBeGreaterThan(0);
    });

    it('должен хранить площадь поверхности пирамиды', () => {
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

      const area = warehouse.getArea('py1');
      expect(area).toBeDefined();
      expect(area).toBeGreaterThan(0);
    });
  });

  describe('Observer pattern', () => {
    it('должен обновляться при изменении фигуры', () => {
      const triangle = new ShapeTriangle(
        new Triangle(
          new Point(0, 0, 0, 'p1'),
          new Point(1, 0, 0, 'p2'),
          new Point(0, 1, 0, 'p3'),
          't1',
        ),
        'Triangle1',
      );

      const observableShape = new ObservableShape(triangle);
      observableShape.attach(warehouse);

      // Симулируем изменение - вызываем notify
      observableShape.notify();

      const area = warehouse.getArea('t1');
      expect(area).toBeDefined();
    });
  });

  describe('Удаление данных', () => {
    it('должен удалять данные фигуры', () => {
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
      warehouse.removeShape('t1');

      expect(warehouse.getArea('t1')).toBeUndefined();
      expect(warehouse.getPerimeter('t1')).toBeUndefined();
    });
  });

  describe('Получение всех данных', () => {
    it('должен возвращать все площади', () => {
      const triangle1 = new ShapeTriangle(
        new Triangle(
          new Point(0, 0, 0, 'p1'),
          new Point(1, 0, 0, 'p2'),
          new Point(0, 1, 0, 'p3'),
          't1',
        ),
        'Triangle1',
      );

      const triangle2 = new ShapeTriangle(
        new Triangle(
          new Point(0, 0, 0, 'p4'),
          new Point(2, 0, 0, 'p5'),
          new Point(0, 2, 0, 'p6'),
          't2',
        ),
        'Triangle2',
      );

      warehouse.updateShapeData(triangle1);
      warehouse.updateShapeData(triangle2);

      const areas = warehouse.getAllAreas();
      expect(areas.size).toBe(2);
      expect(areas.has('t1')).toBe(true);
      expect(areas.has('t2')).toBe(true);
    });
  });
});

