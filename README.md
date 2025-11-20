# Design Patterns - Shapes Application

A TypeScript application for working with geometric shapes: Point, Triangle, and Pyramid.

## Project Structure

```
DesignPatterns1/
├── src/
│   ├── entities/          # Entity classes (Point, Triangle, Pyramid)
│   ├── factories/          # Factory Method pattern
│   ├── validators/         # Validators
│   ├── services/           # Business logic
│   ├── exceptions/         # Custom exceptions
│   ├── utils/             # Utilities and constants
│   └── index.ts           # Entry point
├── tests/                 # Tests (separate folder)
│   └── entities/          # Tests for entity classes
├── dist/                   # Compiled JavaScript (generated automatically on `npm run build`)
├── data/                   # Data files (.txt)
└── logs/                   # Application logs

```

**Note:** 
- `src/` - source TypeScript code
- `dist/` - compiled JavaScript code (created during build, not committed to git)
- `tests/` - tests are in a separate folder for better project organization

## Installation

```bash
npm install
```

## Build

```bash
npm run build
```

## Run

```bash
npm start
```

## Testing

```bash
npm test
```

## Linting

```bash
npm run lint
npm run lint:fix
```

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
