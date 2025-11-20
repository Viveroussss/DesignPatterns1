export class Point {
  readonly x: number;

  readonly y: number;

  readonly z: number;

  readonly id: string;

  constructor(x: number, y: number, z: number = 0, id: string = '') {
    this.x = x;
    this.y = y;
    this.z = z;
    this.id = id;
  }

  distanceTo(other: Point): number {
    const dx = this.x - other.x;
    const dy = this.y - other.y;
    const dz = this.z - other.z;
    return Math.sqrt(dx * dx + dy * dy + dz * dz);
  }
}

