import { ICommand } from '../interfaces/ICommand.js';
import { IFileService } from '../interfaces/IFileService.js';

export class DeleteFileCommand implements ICommand {
  private fileService: IFileService;
  private filePath: string;
  private deletedContent: string | null = null;

  constructor(fileService: IFileService, filePath: string) {
    this.fileService = fileService;
    this.filePath = filePath;
  }

  async execute(): Promise<void> {
    try {
      this.deletedContent = await this.fileService.readFile(this.filePath);
    } catch {
      throw new Error(`Cannot read file ${this.filePath} before deletion`);
    }

    await this.fileService.deleteFile(this.filePath);
    console.log(`File ${this.filePath} has been deleted successfully`);
  }

  async undo(): Promise<void> {
    if (this.deletedContent === null) {
      throw new Error('Cannot undo: file content was not saved');
    }

    await this.fileService.writeFile(this.filePath, this.deletedContent);
    console.log(`File ${this.filePath} has been restored (undo)`);
  }
}

