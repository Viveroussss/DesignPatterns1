import * as fs from 'fs/promises';
import * as path from 'path';
import { IFileService } from '../interfaces/IFileService.js';

export class RealFileService implements IFileService {
  private baseDir: string;

  constructor(baseDir: string = './files') {
    this.baseDir = baseDir;
  }

  async readFile(filePath: string): Promise<string> {
    const fullPath = this.getFullPath(filePath);
    try {
      const content = await fs.readFile(fullPath, 'utf-8');
      return content;
    } catch (error) {
      throw new Error(`Failed to read file ${filePath}: ${error instanceof Error ? error.message : String(error)}`);
    }
  }

  async writeFile(filePath: string, content: string): Promise<void> {
    const fullPath = this.getFullPath(filePath);
    try {
      const dir = path.dirname(fullPath);
      await fs.mkdir(dir, { recursive: true });
      await fs.writeFile(fullPath, content, 'utf-8');
    } catch (error) {
      throw new Error(`Failed to write file ${filePath}: ${error instanceof Error ? error.message : String(error)}`);
    }
  }

  async deleteFile(filePath: string): Promise<void> {
    const fullPath = this.getFullPath(filePath);
    try {
      await fs.unlink(fullPath);
    } catch (error) {
      throw new Error(`Failed to delete file ${filePath}: ${error instanceof Error ? error.message : String(error)}`);
    }
  }

  async fileExists(filePath: string): Promise<boolean> {
    const fullPath = this.getFullPath(filePath);
    try {
      await fs.access(fullPath);
      return true;
    } catch {
      return false;
    }
  }

  private getFullPath(filePath: string): string {
    const normalizedPath = path.normalize(filePath);
    if (normalizedPath.startsWith('..')) {
      throw new Error('Access denied: Invalid file path');
    }
    return path.join(this.baseDir, normalizedPath);
  }
}

