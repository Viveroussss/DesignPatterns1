import { IShape } from '../interfaces/IShape.js';

export class IdComparator implements Comparator<IShape> {
  compare(a: IShape, b: IShape): number {
    return a.id.localeCompare(b.id);
  }
}

export class NameComparator implements Comparator<IShape> {
  compare(a: IShape, b: IShape): number {
    return a.name.localeCompare(b.name);
  }
}

export class FirstPointXComparator implements Comparator<IShape> {
  compare(a: IShape, b: IShape): number {
    return a.getFirstPoint().x - b.getFirstPoint().x;
  }
}

export class FirstPointYComparator implements Comparator<IShape> {
  compare(a: IShape, b: IShape): number {
    return a.getFirstPoint().y - b.getFirstPoint().y;
  }
}

export class FirstPointZComparator implements Comparator<IShape> {
  compare(a: IShape, b: IShape): number {
    return a.getFirstPoint().z - b.getFirstPoint().z;
  }
}

export class DistanceFromOriginComparator implements Comparator<IShape> {
  compare(a: IShape, b: IShape): number {
    const distA = a.getDistanceFromOrigin?.() ?? 0;
    const distB = b.getDistanceFromOrigin?.() ?? 0;
    return distA - distB;
  }
}

export interface Comparator<T> {
  compare(a: T, b: T): number;
}

