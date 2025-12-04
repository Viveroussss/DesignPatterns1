import { Point } from '../entities/Point.js';

export interface IShape {
  readonly id: string;
  readonly name: string;
  getFirstPoint(): Point;
  getArea?(): number | undefined;
  getVolume?(): number | undefined;
  getPerimeter?(): number | undefined;
  getDistanceFromOrigin?(): number | undefined;
}

