import { ShapeRepository } from '../../src/repository/ShapeRepository.js';
import { ShapeTriangle } from '../../src/entities/ShapeTriangle.js';
import { ShapePyramid } from '../../src/entities/ShapePyramid.js';
import { Triangle } from '../../src/entities/Triangle.js';
import { Pyramid } from '../../src/entities/Pyramid.js';
import { Point } from '../../src/entities/Point.js';
import { IdSpecification, NameSpecification, FirstQuadrantSpecification, AreaRangeSpecification, DistanceFromOriginSpecification } from '../../src/repository/ShapeSpecifications.js';
import { Warehouse } from '../../src/warehouse/Warehouse.js';
import { IdComparator, NameComparator, FirstPointXComparator, FirstPointYComparator, DistanceFromOriginComparator } from '../../src/comparators/ShapeComparators.js';

describe('ShapeRepository', () => {
  let repository: ShapeRepository;
  let warehouse: Warehouse;

  beforeEach(() => {
    repository = new ShapeRepository();
    warehouse = Warehouse.getInstance();
    warehouse.clear();
  });

  describe('Добавление и удаление фигур', () => {
    it('должен добавлять фигуру в репозиторий', () => {
      const point1 = new Point(0, 0, 0, 'p1');
      const point2 = new Point(1, 0, 0, 'p2');
      const point3 = new Point(0, 1, 0, 'p3');
      const triangle = new Triangle(point1, point2, point3, 't1');
      const shape = new ShapeTriangle(triangle, 'Triangle1');

      repository.add(shape);

      expect(repository.size()).toBe(1);
      expect(repository.getById('t1')).toBeDefined();
    });

    it('должен удалять фигуру из репозитория', () => {
      const point1 = new Point(0, 0, 0, 'p1');
      const point2 = new Point(1, 0, 0, 'p2');
      const point3 = new Point(0, 1, 0, 'p3');
      const triangle = new Triangle(point1, point2, point3, 't1');
      const shape = new ShapeTriangle(triangle, 'Triangle1');

      repository.add(shape);
      const removed = repository.remove('t1');

      expect(removed).toBe(true);
      expect(repository.size()).toBe(0);
      expect(repository.getById('t1')).toBeUndefined();
    });

    it('должен возвращать false при удалении несуществующей фигуры', () => {
      const removed = repository.remove('nonexistent');
      expect(removed).toBe(false);
    });
  });

  describe('Поиск по спецификациям', () => {
    beforeEach(() => {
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

      const pyramid1 = new ShapePyramid(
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

      repository.add(triangle1);
      repository.add(triangle2);
      repository.add(pyramid1);
    });

    it('должен находить фигуру по ID', () => {
      const spec = new IdSpecification('t1');
      const results = repository.findBySpecification(spec);

      expect(results).toHaveLength(1);
      expect(results[0].id).toBe('t1');
    });

    it('должен находить фигуры по имени', () => {
      const spec = new NameSpecification('Triangle1');
      const results = repository.findBySpecification(spec);

      expect(results).toHaveLength(1);
      expect(results[0].name).toBe('Triangle1');
    });

    it('должен находить фигуры в первом квадранте', () => {
      const spec = new FirstQuadrantSpecification();
      const results = repository.findBySpecification(spec);

      expect(results.length).toBeGreaterThan(0);
      results.forEach((shape) => {
        const point = shape.getFirstPoint();
        expect(point.x).toBeGreaterThanOrEqual(0);
        expect(point.y).toBeGreaterThanOrEqual(0);
      });
    });

    it('должен находить фигуры по диапазону площади', () => {
      const spec = new AreaRangeSpecification(0, 10, warehouse);
      const results = repository.findBySpecification(spec);

      expect(results.length).toBeGreaterThan(0);
    });

    it('должен находить фигуры по расстоянию от начала координат', () => {
      const spec = new DistanceFromOriginSpecification(0, 5);
      const results = repository.findBySpecification(spec);

      expect(results.length).toBeGreaterThan(0);
    });
  });

  describe('Сортировка', () => {
    beforeEach(() => {
      const triangle1 = new ShapeTriangle(
        new Triangle(
          new Point(3, 3, 0, 'p1'),
          new Point(4, 3, 0, 'p2'),
          new Point(3, 4, 0, 'p3'),
          't3',
        ),
        'CTriangle',
      );

      const triangle2 = new ShapeTriangle(
        new Triangle(
          new Point(1, 1, 0, 'p4'),
          new Point(2, 1, 0, 'p5'),
          new Point(1, 2, 0, 'p6'),
          't1',
        ),
        'ATriangle',
      );

      const triangle3 = new ShapeTriangle(
        new Triangle(
          new Point(2, 2, 0, 'p7'),
          new Point(3, 2, 0, 'p8'),
          new Point(2, 3, 0, 'p9'),
          't2',
        ),
        'BTriangle',
      );

      repository.add(triangle1);
      repository.add(triangle2);
      repository.add(triangle3);
    });

    it('должен сортировать по ID', () => {
      const sorted = repository.sort(new IdComparator());

      expect(sorted[0].id).toBe('t1');
      expect(sorted[1].id).toBe('t2');
      expect(sorted[2].id).toBe('t3');
    });

    it('должен сортировать по имени', () => {
      const sorted = repository.sort(new NameComparator());

      expect(sorted[0].name).toBe('ATriangle');
      expect(sorted[1].name).toBe('BTriangle');
      expect(sorted[2].name).toBe('CTriangle');
    });

    it('должен сортировать по X координате первой точки', () => {
      const sorted = repository.sort(new FirstPointXComparator());

      expect(sorted[0].getFirstPoint().x).toBe(1);
      expect(sorted[1].getFirstPoint().x).toBe(2);
      expect(sorted[2].getFirstPoint().x).toBe(3);
    });

    it('должен сортировать по Y координате первой точки', () => {
      const sorted = repository.sort(new FirstPointYComparator());

      expect(sorted[0].getFirstPoint().y).toBe(1);
      expect(sorted[1].getFirstPoint().y).toBe(2);
      expect(sorted[2].getFirstPoint().y).toBe(3);
    });

    it('должен сортировать по расстоянию от начала координат', () => {
      const sorted = repository.sort(new DistanceFromOriginComparator());

      const dist1 = sorted[0].getDistanceFromOrigin?.() ?? 0;
      const dist2 = sorted[1].getDistanceFromOrigin?.() ?? 0;
      const dist3 = sorted[2].getDistanceFromOrigin?.() ?? 0;

      expect(dist1).toBeLessThanOrEqual(dist2);
      expect(dist2).toBeLessThanOrEqual(dist3);
    });
  });

  describe('Интеграция с Warehouse', () => {
    it('должен автоматически обновлять Warehouse при добавлении фигуры', () => {
      const triangle = new ShapeTriangle(
        new Triangle(
          new Point(0, 0, 0, 'p1'),
          new Point(1, 0, 0, 'p2'),
          new Point(0, 1, 0, 'p3'),
          't1',
        ),
        'Triangle1',
      );

      repository.add(triangle);

      const area = warehouse.getArea('t1');
      const perimeter = warehouse.getPerimeter('t1');

      expect(area).toBeDefined();
      expect(perimeter).toBeDefined();
      expect(area).toBeGreaterThan(0);
      expect(perimeter).toBeGreaterThan(0);
    });

    it('должен удалять данные из Warehouse при удалении фигуры', () => {
      const triangle = new ShapeTriangle(
        new Triangle(
          new Point(0, 0, 0, 'p1'),
          new Point(1, 0, 0, 'p2'),
          new Point(0, 1, 0, 'p3'),
          't1',
        ),
        'Triangle1',
      );

      repository.add(triangle);
      repository.remove('t1');

      expect(warehouse.getArea('t1')).toBeUndefined();
      expect(warehouse.getPerimeter('t1')).toBeUndefined();
    });
  });
});

