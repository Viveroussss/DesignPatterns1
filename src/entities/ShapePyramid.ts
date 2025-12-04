import { Pyramid } from './Pyramid.js';
import { IShape } from '../interfaces/IShape.js';
import { Point } from './Point.js';
import { PyramidService } from '../services/PyramidService.js';


export class ShapePyramid implements IShape {
  readonly id: string;

  readonly name: string;

  private readonly pyramid: Pyramid;

  private readonly pyramidService: PyramidService;

  constructor(pyramid: Pyramid, name: string = 'Pyramid') {
    this.pyramid = pyramid;
    this.id = pyramid.id;
    this.name = name;
    this.pyramidService = new PyramidService();
  }

  getFirstPoint(): Point {
    return this.pyramid.base1;
  }

  getArea(): number {
    return this.pyramidService.calculateSurfaceArea(this.pyramid);
  }

  getVolume(): number {
    return this.pyramidService.calculateVolume(this.pyramid);
  }

  getDistanceFromOrigin(): number {
    const firstPoint = this.getFirstPoint();
    return Math.sqrt(firstPoint.x ** 2 + firstPoint.y ** 2 + firstPoint.z ** 2);
  }

  getPyramid(): Pyramid {
    return this.pyramid;
  }
}

