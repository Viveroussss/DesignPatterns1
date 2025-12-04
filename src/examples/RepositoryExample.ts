import { ShapeRepository } from '../repository/ShapeRepository.js';
import { ShapeTriangle } from '../entities/ShapeTriangle.js';
import { ShapePyramid } from '../entities/ShapePyramid.js';
import { Triangle } from '../entities/Triangle.js';
import { Pyramid } from '../entities/Pyramid.js';
import { Point } from '../entities/Point.js';
import {
  IdSpecification,
  NameSpecification,
  FirstQuadrantSpecification,
  AreaRangeSpecification,
  DistanceFromOriginSpecification,
  AndSpecification,
} from '../repository/ShapeSpecifications.js';
import { Warehouse } from '../warehouse/Warehouse.js';
import {
  IdComparator,
  NameComparator,
  FirstPointXComparator,
} from '../comparators/ShapeComparators.js';


export function demonstrateRepository(): void {
  console.log('=== Демонстрация работы c репозиторием фигур ===\n');

  const repository = new ShapeRepository();
  const warehouse = Warehouse.getInstance();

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

  console.log('1. Добавление фигур в репозиторий:');
  repository.add(triangle1);
  repository.add(triangle2);
  repository.add(pyramid1);
  console.log(`   Всего фигур в репозитории: ${repository.size()}\n`);

  console.log('2. Данные в Warehouse:');
  console.log(`   Площадь треугольника t1: ${warehouse.getArea('t1')?.toFixed(2)}`);
  console.log(`   Периметр треугольника t1: ${warehouse.getPerimeter('t1')?.toFixed(2)}`);
  console.log(`   Объем пирамиды py1: ${warehouse.getVolume('py1')?.toFixed(2)}`);
  console.log(`   Площадь поверхности пирамиды py1: ${warehouse.getArea('py1')?.toFixed(2)}\n`);

  console.log('3. Поиск по ID:');
  const idSpec = new IdSpecification('t1');
  const foundById = repository.findBySpecification(idSpec);
  console.log(`   Найдено фигур с ID 't1': ${foundById.length}\n`);

  console.log('4. Поиск по имени:');
  const nameSpec = new NameSpecification('Triangle1');
  const foundByName = repository.findBySpecification(nameSpec);
  console.log(`   Найдено фигур с именем 'Triangle1': ${foundByName.length}\n`);

  console.log('5. Поиск фигур в первом квадранте:');
  const quadrantSpec = new FirstQuadrantSpecification();
  const inFirstQuadrant = repository.findBySpecification(quadrantSpec);
  console.log(`   Найдено фигур в первом квадранте: ${inFirstQuadrant.length}`);
  inFirstQuadrant.forEach((shape) => {
    const point = shape.getFirstPoint();
    console.log(`     - ${shape.name} (ID: ${shape.id}) в точке (${point.x}, ${point.y})`);
  });
  console.log();

  console.log('6. Поиск по диапазону площади (0-10):');
  const areaSpec = new AreaRangeSpecification(0, 10, warehouse);
  const byArea = repository.findBySpecification(areaSpec);
  console.log(`   Найдено фигур: ${byArea.length}`);
  byArea.forEach((shape) => {
    const area = warehouse.getArea(shape.id);
    console.log(`     - ${shape.name} (ID: ${shape.id}) площадь: ${area?.toFixed(2)}`);
  });
  console.log();

  console.log('7. Поиск по расстоянию от начала координат (0-5):');
  const distanceSpec = new DistanceFromOriginSpecification(0, 5);
  const byDistance = repository.findBySpecification(distanceSpec);
  console.log(`   Найдено фигур: ${byDistance.length}`);
  byDistance.forEach((shape) => {
    const distance = shape.getDistanceFromOrigin?.();
    console.log(`     - ${shape.name} (ID: ${shape.id}) расстояние: ${distance?.toFixed(2)}`);
  });
  console.log();

  console.log('8. Композитная спецификация (в первом квадранте И расстояние 0-5):');
  const compositeSpec = new AndSpecification(quadrantSpec, distanceSpec);
  const compositeResults = repository.findBySpecification(compositeSpec);
  console.log(`   Найдено фигур: ${compositeResults.length}\n`);

  console.log('9. Сортировка по ID:');
  const sortedById = repository.sort(new IdComparator());
  sortedById.forEach((shape) => {
    console.log(`     - ${shape.id}: ${shape.name}`);
  });
  console.log();

  console.log('10. Сортировка по имени:');
  const sortedByName = repository.sort(new NameComparator());
  sortedByName.forEach((shape) => {
    console.log(`     - ${shape.name} (ID: ${shape.id})`);
  });
  console.log();

  console.log('11. Сортировка по X координате первой точки:');
  const sortedByX = repository.sort(new FirstPointXComparator());
  sortedByX.forEach((shape) => {
    const point = shape.getFirstPoint();
    console.log(`     - ${shape.name} (ID: ${shape.id}) X: ${point.x}`);
  });
  console.log();

  console.log('12. Удаление фигуры:');
  const removed = repository.remove('t1');
  console.log(`   Фигура t1 удалена: ${removed}`);
  console.log(`   Всего фигур в репозитории: ${repository.size()}`);
  console.log(`   Данные в Warehouse для t1: ${warehouse.getArea('t1') ?? 'удалены'}\n`);
}

