import { Point } from './Point.js';

export class Pyramid {
  readonly base1: Point;

  readonly base2: Point;

  readonly base3: Point;

  readonly base4: Point;

  readonly apex: Point;

  readonly id: string;

  constructor(
    base1: Point,
    base2: Point,
    base3: Point,
    base4: Point,
    apex: Point,
    id: string = '',
  ) {
    this.base1 = base1;
    this.base2 = base2;
    this.base3 = base3;
    this.base4 = base4;
    this.apex = apex;
    this.id = id;
  }
}

