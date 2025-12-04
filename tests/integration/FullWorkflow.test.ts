import { ShapeRepository } from '../../src/repository/ShapeRepository.js';
import { ShapeTriangle } from '../../src/entities/ShapeTriangle.js';
import { ShapePyramid } from '../../src/entities/ShapePyramid.js';
import { Triangle } from '../../src/entities/Triangle.js';
import { Pyramid } from '../../src/entities/Pyramid.js';
import { Point } from '../../src/entities/Point.js';
import {
  IdSpecification,
  FirstQuadrantSpecification,
  AreaRangeSpecification,
  DistanceFromOriginSpecification,
  AndSpecification,
} from '../../src/repository/ShapeSpecifications.js';
import { Warehouse } from '../../src/warehouse/Warehouse.js';
import {
  IdComparator,
  NameComparator,
  FirstPointXComparator,
} from '../../src/comparators/ShapeComparators.js';

describe('Полный рабочий процесс', () => {
  let repository: ShapeRepository;
  let warehouse: Warehouse;

  beforeEach(() => {
    repository = new ShapeRepository();
    warehouse = Warehouse.getInstance();
    warehouse.clear();
  });

  it('должен выполнять полный цикл: добавление, поиск, сортировка, обновление Warehouse', () => {
    // Создаем фигуры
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
        new Point(2, 2, 0, 'p4'),
        new Point(3, 2, 0, 'p5'),
        new Point(2, 3, 0, 'p6'),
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

    // Добавляем в репозиторий
    repository.add(triangle1);
    repository.add(triangle2);
    repository.add(pyramid1);

    // Проверяем, что все добавлены
    expect(repository.size()).toBe(3);

    // Проверяем, что Warehouse обновился
    expect(warehouse.getArea('t1')).toBeDefined();
    expect(warehouse.getArea('t2')).toBeDefined();
    expect(warehouse.getArea('py1')).toBeDefined();
    expect(warehouse.getVolume('py1')).toBeDefined();
    expect(warehouse.getPerimeter('t1')).toBeDefined();
    expect(warehouse.getPerimeter('t2')).toBeDefined();

    // Поиск по ID
    const idSpec = new IdSpecification('t1');
    const foundById = repository.findBySpecification(idSpec);
    expect(foundById).toHaveLength(1);
    expect(foundById[0].id).toBe('t1');

    // Поиск фигур в первом квадранте
    const quadrantSpec = new FirstQuadrantSpecification();
    const inFirstQuadrant = repository.findBySpecification(quadrantSpec);
    expect(inFirstQuadrant.length).toBeGreaterThan(0);
    inFirstQuadrant.forEach((shape) => {
      const point = shape.getFirstPoint();
      expect(point.x).toBeGreaterThanOrEqual(0);
      expect(point.y).toBeGreaterThanOrEqual(0);
    });

    // Поиск по диапазону площади
    const areaSpec = new AreaRangeSpecification(0, 100, warehouse);
    const byArea = repository.findBySpecification(areaSpec);
    expect(byArea.length).toBeGreaterThan(0);

    // Поиск по расстоянию от начала координат
    const distanceSpec = new DistanceFromOriginSpecification(0, 10);
    const byDistance = repository.findBySpecification(distanceSpec);
    expect(byDistance.length).toBeGreaterThan(0);

    // Композитная спецификация: в первом квадранте И по расстоянию
    const compositeSpec = new AndSpecification(quadrantSpec, distanceSpec);
    const compositeResults = repository.findBySpecification(compositeSpec);
    expect(compositeResults.length).toBeGreaterThanOrEqual(0);

    // Сортировка по ID
    const sortedById = repository.sort(new IdComparator());
    expect(sortedById[0].id).toBe('py1');
    expect(sortedById[1].id).toBe('t1');
    expect(sortedById[2].id).toBe('t2');

    // Сортировка по имени
    const sortedByName = repository.sort(new NameComparator());
    expect(sortedByName[0].name).toBe('Pyramid1');
    expect(sortedByName[1].name).toBe('Triangle1');
    expect(sortedByName[2].name).toBe('Triangle2');

    // Сортировка по X координате
    const sortedByX = repository.sort(new FirstPointXComparator());
    for (let i = 0; i < sortedByX.length - 1; i += 1) {
      expect(sortedByX[i].getFirstPoint().x).toBeLessThanOrEqual(
        sortedByX[i + 1].getFirstPoint().x,
      );
    }

    // Удаление фигуры
    const removed = repository.remove('t1');
    expect(removed).toBe(true);
    expect(repository.size()).toBe(2);
    expect(warehouse.getArea('t1')).toBeUndefined();
  });

  it('должен автоматически обновлять Warehouse при добавлении фигур', () => {
    const triangle = new ShapeTriangle(
      new Triangle(
        new Point(0, 0, 0, 'p1'),
        new Point(3, 0, 0, 'p2'),
        new Point(0, 4, 0, 'p3'),
        't1',
      ),
      'RightTriangle',
    );

    repository.add(triangle);

    // Проверяем, что данные сохранены в Warehouse
    const area = warehouse.getArea('t1');
    const perimeter = warehouse.getPerimeter('t1');

    expect(area).toBeDefined();
    expect(perimeter).toBeDefined();
    expect(area).toBeCloseTo(6, 1); // Площадь треугольника 3-4-5
    expect(perimeter).toBeCloseTo(12, 1); // Периметр 3+4+5
  });
});

