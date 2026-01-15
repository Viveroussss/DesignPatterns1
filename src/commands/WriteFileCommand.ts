import { ICommand } from '../interfaces/ICommand.js';
import { IFileService } from '../interfaces/IFileService.js';

export class WriteFileCommand implements ICommand {
  private fileService: IFileService;
  private filePath: string;
  private content: string;
  private previousContent: string | null = null;

  constructor(fileService: IFileService, filePath: string, content: string) {
    this.fileService = fileService;
    this.filePath = filePath;
    this.content = content;
  }

  async execute(): Promise<void> {
    try {
      const exists = await this.fileService.fileExists(this.filePath);
      if (exists) {
        this.previousContent = await this.fileService.readFile(this.filePath);
      }
    } catch {
      this.previousContent = null;
    }

    await this.fileService.writeFile(this.filePath, this.content);
    console.log(`File ${this.filePath} has been written successfully`);
  }

  async undo(): Promise<void> {
    if (this.previousContent === null) {
      try {
        await this.fileService.deleteFile(this.filePath);
        console.log(`File ${this.filePath} has been deleted (undo)`);
      } catch {
        // Игнорируем ошибки при удалении
      }
    } else {
      await this.fileService.writeFile(this.filePath, this.previousContent);
      console.log(`File ${this.filePath} has been restored (undo)`);
    }
  }
}

