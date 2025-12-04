# Design Patterns - Shapes Application

A TypeScript application for working with geometric shapes: Point, Triangle, and Pyramid. Implements design patterns: Repository, Specification, Comparator, Observer, and Singleton.

## Project Structure

```
DesignPatterns1/
├── src/
│   ├── entities/          # Entity classes (Point, Triangle, Pyramid, ShapeTriangle, ShapePyramid, ObservableShape)
│   ├── factories/          # Factory Method pattern
│   ├── validators/         # Validators
│   ├── services/           # Business logic
│   ├── exceptions/         # Custom exceptions
│   ├── utils/             # Utilities and constants
│   ├── interfaces/        # Interfaces (IShape, IObservable, IObserver)
│   ├── repository/        # Repository pattern and Specifications
│   ├── comparators/       # Comparator pattern implementations
│   ├── warehouse/         # Warehouse (Singleton + Observer)
│   ├── examples/          # Usage examples
│   ├── index.ts           # Entry point (original application)
│   └── demo.ts            # Demo with Repository
├── tests/                 # Tests
│   ├── entities/
│   ├── repository/
│   ├── warehouse/
│   ├── specifications/
│   ├── comparators/
│   └── integration/
├── dist/                   # Compiled JavaScript (generated automatically)
├── data/                   # Data files (.txt)
└── logs/                   # Application logs
```

**Note:** 
- `src/` - source TypeScript code
- `dist/` - compiled JavaScript code (created during build)
- `tests/` - comprehensive test suite for all components

## Installation

```bash
npm install
```

## Build

Compile TypeScript to JavaScript:

```bash
npm run build
```

## Run Applications

### 1. Original Application (reads from data files)

```bash
npm start
```

This runs the original application that reads shapes from `data/` folder files.

### 2. Demo with Repository Pattern

Demonstrates the new functionality with Repository, Warehouse, Specifications, and Comparators:

```bash
npm run demo
```

Or manually:

```bash
npm run build
node dist/demo.js
```

This demonstrates:
- Creating shapes and adding them to Repository
- Automatic Warehouse updates (Observer pattern)
- Searching with Specifications
- Sorting with Comparators
- Removing shapes

## Testing

Run all tests:

```bash
npm test
```

Run tests in watch mode:

```bash
npm run test:watch
```

## Linting

```bash
npm run lint
npm run lint:fix
```

## Implemented Design Patterns

### 1. Repository Pattern
- `ShapeRepository` - stores all geometric shapes
- Methods: `add()`, `remove()`, `getById()`, `getAll()`, `findBySpecification()`, `sort()`

### 2. Specification Pattern
- `ISpecification<T>` - interface for search specifications
- Implementations:
  - `IdSpecification` - search by ID
  - `NameSpecification` - search by name
  - `FirstQuadrantSpecification` - find shapes in first quadrant
  - `AreaRangeSpecification` - find shapes by area range
  - `VolumeRangeSpecification` - find shapes by volume range
  - `PerimeterRangeSpecification` - find shapes by perimeter range
  - `DistanceFromOriginSpecification` - find shapes by distance from origin
- Composite specifications: `AndSpecification`, `OrSpecification`, `NotSpecification`

### 3. Comparator Pattern
- `Comparator<T>` - interface for sorting
- Implementations:
  - `IdComparator` - sort by ID
  - `NameComparator` - sort by name
  - `FirstPointXComparator` - sort by X coordinate
  - `FirstPointYComparator` - sort by Y coordinate
  - `FirstPointZComparator` - sort by Z coordinate
  - `DistanceFromOriginComparator` - sort by distance from origin

### 4. Observer Pattern
- `ObservableShape` - wraps shapes to make them observable
- `Warehouse` implements `IObserver` to receive updates
- Automatic recalculation when shapes change

### 5. Singleton Pattern
- `Warehouse` - single instance stores all areas, volumes, and perimeters

## Warehouse

The `Warehouse` class (Singleton) automatically stores:
- Areas of all shapes
- Volumes of all shapes
- Perimeters of all shapes

Any change to a shape triggers automatic recalculation via Observer pattern.

## Functionality

### Triangle
- Calculate area and perimeter
- Check if points form a triangle (not collinear)
- Determine triangle type:
  - Right-angled
  - Isosceles
  - Equilateral
  - Acute/Obtuse

### Pyramid
- Calculate surface area and volume
- Calculate volume ratio after cutting by coordinate plane
- Check if object is a pyramid
- Check if base is on a coordinate plane

## Usage Example

```typescript
import { ShapeRepository } from './repository/ShapeRepository.js';
import { ShapeTriangle } from './entities/ShapeTriangle.js';
import { Triangle } from './entities/Triangle.js';
import { Point } from './entities/Point.js';
import { IdSpecification } from './repository/ShapeSpecifications.js';
import { IdComparator } from './comparators/ShapeComparators.js';
import { Warehouse } from './warehouse/Warehouse.js';

// Create repository
const repository = new ShapeRepository();

// Create shape
const triangle = new ShapeTriangle(
  new Triangle(
    new Point(0, 0, 0, 'p1'),
    new Point(1, 0, 0, 'p2'),
    new Point(0, 1, 0, 'p3'),
    't1'
  ),
  'Triangle1'
);

// Add to repository
repository.add(triangle);

// Get Warehouse instance
const warehouse = Warehouse.getInstance();
console.log('Area:', warehouse.getArea('t1')); // Automatic calculation

// Search by specification
const spec = new IdSpecification('t1');
const results = repository.findBySpecification(spec);

// Sort
const sorted = repository.sort(new IdComparator());
```

## Data Format

### Point
```
x y [z]
```

### Triangle
```
x1 y1 z1 x2 y2 z2 x3 y3 z3
```

### Pyramid
```
x1 y1 z1 x2 y2 z2 x3 y3 z3 x4 y4 z4 x5 y5 z5
```
where first 4 points are the base, last is the apex

## Technologies

- TypeScript
- Jest (testing)
- ESLint
- Pino (logging)