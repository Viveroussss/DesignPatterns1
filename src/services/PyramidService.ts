import { Pyramid } from '../entities/Pyramid.js';
import { Point } from '../entities/Point.js';
import { EPSILON } from '../utils/constants.js';

export class PyramidService {
  calculateBaseArea(pyramid: Pyramid): number {
    const {
      base1, base2, base3, base4,
    } = pyramid;
    const area1 = Math.abs(
      (base1.x * (base2.y - base3.y)
        + base2.x * (base3.y - base1.y)
        + base3.x * (base1.y - base2.y)) / 2,
    );
    const area2 = Math.abs(
      (base1.x * (base3.y - base4.y)
        + base3.x * (base4.y - base1.y)
        + base4.x * (base1.y - base3.y)) / 2,
    );
    return area1 + area2;
  }

  calculateHeight(pyramid: Pyramid): number {
    const {
      base1, base2, base3, base4, apex,
    } = pyramid;
    const baseZ = (base1.z + base2.z + base3.z + base4.z) / 4;
    return Math.abs(apex.z - baseZ);
  }

  calculateVolume(pyramid: Pyramid): number {
    const baseArea = this.calculateBaseArea(pyramid);
    const height = this.calculateHeight(pyramid);
    return (baseArea * height) / 3;
  }

  calculateSurfaceArea(pyramid: Pyramid): number {
    const baseArea = this.calculateBaseArea(pyramid);
    const lateralArea = this.calculateLateralArea(pyramid);
    return baseArea + lateralArea;
  }

  private calculateLateralArea(pyramid: Pyramid): number {
    const {
      base1, base2, base3, base4, apex,
    } = pyramid;
    const face1 = this.calculateTriangleArea(base1, base2, apex);
    const face2 = this.calculateTriangleArea(base2, base3, apex);
    const face3 = this.calculateTriangleArea(base3, base4, apex);
    const face4 = this.calculateTriangleArea(base4, base1, apex);
    return face1 + face2 + face3 + face4;
  }

  private calculateTriangleArea(p1: Point, p2: Point, p3: Point): number {
    return Math.abs(
      (p1.x * (p2.y - p3.y) + p2.x * (p3.y - p1.y) + p3.x * (p1.y - p2.y)) / 2,
    );
  }

  isPyramid(pyramid: Pyramid): boolean {
    try {
      const baseArea = this.calculateBaseArea(pyramid);
      const height = this.calculateHeight(pyramid);
      return baseArea > EPSILON && height > EPSILON;
    } catch {
      return false;
    }
  }

  isBaseOnCoordinatePlane(pyramid: Pyramid, plane: 'xy' | 'xz' | 'yz'): boolean {
    const {
      base1, base2, base3, base4,
    } = pyramid;
    const basePoints = [base1, base2, base3, base4];
    if (plane === 'xy') {
      return basePoints.every((p) => Math.abs(p.z) < EPSILON);
    }
    if (plane === 'xz') {
      return basePoints.every((p) => Math.abs(p.y) < EPSILON);
    }
    if (plane === 'yz') {
      return basePoints.every((p) => Math.abs(p.x) < EPSILON);
    }
    return false;
  }

  calculateVolumeRatioAfterPlaneCut(
    pyramid: Pyramid,
    plane: 'xy' | 'xz' | 'yz',
    distance: number,
  ): number {
    const fullVolume = this.calculateVolume(pyramid);
    if (Math.abs(fullVolume) < EPSILON) {
      return 0;
    }
    const cutVolume = this.calculateVolumeAfterCut(pyramid, plane, distance);
    return cutVolume / fullVolume;
  }

  private calculateVolumeAfterCut(
    pyramid: Pyramid,
    plane: 'xy' | 'xz' | 'yz',
    distance: number,
  ): number {
    const {
      base1, base2, base3, base4, apex,
    } = pyramid;
    let baseCoord = 0;
    let apexCoord = 0;
    if (plane === 'xy') {
      baseCoord = (base1.z + base2.z + base3.z + base4.z) / 4;
      apexCoord = apex.z;
    } else if (plane === 'xz') {
      baseCoord = (base1.y + base2.y + base3.y + base4.y) / 4;
      apexCoord = apex.y;
    } else if (plane === 'yz') {
      baseCoord = (base1.x + base2.x + base3.x + base4.x) / 4;
      apexCoord = apex.x;
    }
    const minCoord = Math.min(baseCoord, apexCoord);
    const maxCoord = Math.max(baseCoord, apexCoord);
    if (distance < minCoord || distance > maxCoord) {
      return 0;
    }
    const height = this.calculateHeight(pyramid);
    const cutHeight = Math.abs(distance - minCoord);
    const ratio = cutHeight / height;
    const fullVolume = this.calculateVolume(pyramid);
    const cutVolume = fullVolume * ratio * ratio * ratio;
    return cutVolume;
  }

  intersectsOnlyOneAxisAtDistance(
    pyramid: Pyramid,
    axis: 'x' | 'y' | 'z',
    distance: number,
  ): boolean {
    const {
      base1, base2, base3, base4, apex,
    } = pyramid;
    const allPoints = [base1, base2, base3, base4, apex];
    const intersectsX = this.intersectsPlane(allPoints, 'x', distance);
    const intersectsY = this.intersectsPlane(allPoints, 'y', distance);
    const intersectsZ = this.intersectsPlane(allPoints, 'z', distance);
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
    points: Point[],
    axis: 'x' | 'y' | 'z',
    distance: number,
  ): boolean {
    const coords = points.map((p) => {
      if (axis === 'x') {
        return p.x;
      }
      if (axis === 'y') {
        return p.y;
      }
      return p.z;
    });
    const minCoord = Math.min(...coords);
    const maxCoord = Math.max(...coords);
    return distance >= minCoord && distance <= maxCoord;
  }
}

