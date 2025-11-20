import { Point } from './Point.js';

export class Triangle {
  readonly point1: Point;

  readonly point2: Point;

  readonly point3: Point;

  readonly id: string;

  constructor(point1: Point, point2: Point, point3: Point, id: string = '') {
    this.point1 = point1;
    this.point2 = point2;
    this.point3 = point3;
    this.id = id;
  }
}

