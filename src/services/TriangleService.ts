import { Triangle } from '../entities/Triangle.js';
import { EPSILON } from '../utils/constants.js';

export class TriangleService {
  calculateArea(triangle: Triangle): number {
    const { point1, point2, point3 } = triangle;
    return Math.abs(
      (point1.x * (point2.y - point3.y)
        + point2.x * (point3.y - point1.y)
        + point3.x * (point1.y - point2.y)) / 2,
    );
  }

  calculatePerimeter(triangle: Triangle): number {
    const { point1, point2, point3 } = triangle;
    const side1 = point1.distanceTo(point2);
    const side2 = point2.distanceTo(point3);
    const side3 = point3.distanceTo(point1);
    return side1 + side2 + side3;
  }

  isCollinear(triangle: Triangle): boolean {
    const area = this.calculateArea(triangle);
    return Math.abs(area) < EPSILON;
  }

  isRightAngled(triangle: Triangle): boolean {
    const { point1, point2, point3 } = triangle;
    const side1 = point1.distanceTo(point2);
    const side2 = point2.distanceTo(point3);
    const side3 = point3.distanceTo(point1);
    const sides = [side1, side2, side3].sort((a, b) => a - b);
    const a = sides[0];
    const b = sides[1];
    const c = sides[2];
    return Math.abs(a * a + b * b - c * c) < EPSILON;
  }

  isIsosceles(triangle: Triangle): boolean {
    const { point1, point2, point3 } = triangle;
    const side1 = point1.distanceTo(point2);
    const side2 = point2.distanceTo(point3);
    const side3 = point3.distanceTo(point1);
    return (
      Math.abs(side1 - side2) < EPSILON
      || Math.abs(side2 - side3) < EPSILON
      || Math.abs(side3 - side1) < EPSILON
    );
  }

  isEquilateral(triangle: Triangle): boolean {
    const { point1, point2, point3 } = triangle;
    const side1 = point1.distanceTo(point2);
    const side2 = point2.distanceTo(point3);
    const side3 = point3.distanceTo(point1);
    return (
      Math.abs(side1 - side2) < EPSILON
      && Math.abs(side2 - side3) < EPSILON
    );
  }

  isAcute(triangle: Triangle): boolean {
    const { point1, point2, point3 } = triangle;
    const side1 = point1.distanceTo(point2);
    const side2 = point2.distanceTo(point3);
    const side3 = point3.distanceTo(point1);
    const sides = [side1, side2, side3].sort((a, b) => a - b);
    const a = sides[0];
    const b = sides[1];
    const c = sides[2];
    return a * a + b * b > c * c;
  }

  isObtuse(triangle: Triangle): boolean {
    const { point1, point2, point3 } = triangle;
    const side1 = point1.distanceTo(point2);
    const side2 = point2.distanceTo(point3);
    const side3 = point3.distanceTo(point1);
    const sides = [side1, side2, side3].sort((a, b) => a - b);
    const a = sides[0];
    const b = sides[1];
    const c = sides[2];
    return a * a + b * b < c * c;
  }

  intersectsOnlyOneAxisAtDistance(
    triangle: Triangle,
    axis: 'x' | 'y' | 'z',
    distance: number,
  ): boolean {
    const intersectsX = this.intersectsPlane(triangle, 'x', distance);
    const intersectsY = this.intersectsPlane(triangle, 'y', distance);
    const intersectsZ = this.intersectsPlane(triangle, 'z', distance);
    if (axis === 'x') {
      return intersectsX && !intersectsY && !intersectsZ;
    }
    if (axis === 'y') {
      return intersectsY && !intersectsX && !intersectsZ;
    }
    if (axis === 'z') {
      return intersectsZ && !intersectsX && !intersectsY;
    }
    return false;
  }

  private intersectsPlane(
    triangle: Triangle,
    axis: 'x' | 'y' | 'z',
    distance: number,
  ): boolean {
    const { point1, point2, point3 } = triangle;
    let coord1 = 0;
    let coord2 = 0;
    let coord3 = 0;
    if (axis === 'x') {
      coord1 = point1.x;
      coord2 = point2.x;
      coord3 = point3.x;
    } else if (axis === 'y') {
      coord1 = point1.y;
      coord2 = point2.y;
      coord3 = point3.y;
    } else {
      coord1 = point1.z;
      coord2 = point2.z;
      coord3 = point3.z;
    }
    const minCoord = Math.min(coord1, coord2, coord3);
    const maxCoord = Math.max(coord1, coord2, coord3);
    return distance >= minCoord && distance <= maxCoord;
  }
}

