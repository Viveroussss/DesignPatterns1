import { IFileService } from '../interfaces/IFileService.js';
import { User, Permission, FileMetadata } from '../types/User.js';
import { RealFileService } from './RealFileService.js';

export class FileServiceProxy implements IFileService {
  private realFileService: RealFileService;
  private currentUser: User | null = null;
  private filePermissions: Map<string, FileMetadata> = new Map();

  constructor(baseDir: string = './files') {
    this.realFileService = new RealFileService(baseDir);
  }

  setUser(user: User): void {
    this.currentUser = user;
  }

  setFilePermissions(path: string, metadata: FileMetadata): void {
    this.filePermissions.set(path, metadata);
  }

  private hasPermission(filePath: string, requiredPermission: Permission): boolean {
    if (!this.currentUser) {
      throw new Error('User not authenticated');
    }

    const fileMetadata = this.filePermissions.get(filePath);
    if (!fileMetadata) {
      return false;
    }

    if (fileMetadata.owner === this.currentUser.id) {
      return true;
    }

    return this.currentUser.permissions.includes(requiredPermission)
      && fileMetadata.permissions.includes(requiredPermission);
  }

  async readFile(filePath: string): Promise<string> {
    if (!this.hasPermission(filePath, Permission.READ)) {
      throw new Error(`Access denied: User ${this.currentUser?.name} does not have READ permission for ${filePath}`);
    }

    const exists = await this.realFileService.fileExists(filePath);
    if (!exists) {
      throw new Error(`File ${filePath} does not exist`);
    }

    return this.realFileService.readFile(filePath);
  }

  async writeFile(filePath: string, content: string): Promise<void> {
    if (!this.hasPermission(filePath, Permission.WRITE)) {
      throw new Error(`Access denied: User ${this.currentUser?.name} does not have WRITE permission for ${filePath}`);
    }

    await this.realFileService.writeFile(filePath, content);
  }

  async deleteFile(filePath: string): Promise<void> {
    if (!this.hasPermission(filePath, Permission.DELETE)) {
      throw new Error(`Access denied: User ${this.currentUser?.name} does not have DELETE permission for ${filePath}`);
    }

    const exists = await this.realFileService.fileExists(filePath);
    if (!exists) {
      throw new Error(`File ${filePath} does not exist`);
    }

    await this.realFileService.deleteFile(filePath);
  }

  async fileExists(filePath: string): Promise<boolean> {
    return this.realFileService.fileExists(filePath);
  }
}

