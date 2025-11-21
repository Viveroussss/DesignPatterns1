import { readFile } from 'fs/promises';
import { join } from 'path';
import pino from 'pino';
import { FileReadException } from '../exceptions/FileReadException.js';
import {
  POINT_REGEX, TRIANGLE_REGEX, PYRAMID_REGEX, DATA_FOLDER,
} from '../utils/constants.js';

const logger = pino();

export class FileReaderService {
  async readPoints(filename: string): Promise<Array<{ data: string; id: string }>> {
    try {
      const filePath = join(DATA_FOLDER, filename);
      const content = await readFile(filePath, 'utf-8');
      const lines = content.split('\n');
      const points: Array<{ data: string; id: string }> = [];
      lines.forEach((line, index) => {
        const trimmedLine = line.trim();
        if (trimmedLine === '') {
          return;
        }
        if (POINT_REGEX.test(trimmedLine)) {
          points.push({ data: trimmedLine, id: `point_${index + 1}` });
        } else {
          logger.warn(`Invalid point data at line ${index + 1}: ${trimmedLine}`);
        }
      });
      return points;
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Unknown error';
      logger.error(`Error reading points file: ${message}`);
      throw new FileReadException(`Failed to read points file: ${message}`);
    }
  }

  async readTriangles(filename: string): Promise<Array<{ data: string; id: string }>> {
    try {
      const filePath = join(DATA_FOLDER, filename);
      const content = await readFile(filePath, 'utf-8');
      const lines = content.split('\n');
      const triangles: Array<{ data: string; id: string }> = [];
      lines.forEach((line, index) => {
        const trimmedLine = line.trim();
        if (trimmedLine === '') {
          return;
        }
        if (TRIANGLE_REGEX.test(trimmedLine)) {
          triangles.push({ data: trimmedLine, id: `triangle_${index + 1}` });
        } else {
          logger.warn(`Invalid triangle data at line ${index + 1}: ${trimmedLine}`);
        }
      });
      return triangles;
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Unknown error';
      logger.error(`Error reading triangles file: ${message}`);
      throw new FileReadException(`Failed to read triangles file: ${message}`);
    }
  }

  async readPyramids(filename: string): Promise<Array<{ data: string; id: string }>> {
    try {
      const filePath = join(DATA_FOLDER, filename);
      const content = await readFile(filePath, 'utf-8');
      const lines = content.split('\n');
      const pyramids: Array<{ data: string; id: string }> = [];
      lines.forEach((line, index) => {
        const trimmedLine = line.trim();
        if (trimmedLine === '') {
          return;
        }
        if (PYRAMID_REGEX.test(trimmedLine)) {
          pyramids.push({ data: trimmedLine, id: `pyramid_${index + 1}` });
        } else {
          logger.warn(`Invalid pyramid data at line ${index + 1}: ${trimmedLine}`);
        }
      });
      return pyramids;
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Unknown error';
      logger.error(`Error reading pyramids file: ${message}`);
      throw new FileReadException(`Failed to read pyramids file: ${message}`);
    }
  }
}

