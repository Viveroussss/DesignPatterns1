import { ICommand } from '../interfaces/ICommand.js';
import { IFileService } from '../interfaces/IFileService.js';

export class ReadFileCommand implements ICommand {
  private fileService: IFileService;
  private filePath: string;
  private result: string | null = null;

  constructor(fileService: IFileService, filePath: string) {
    this.fileService = fileService;
    this.filePath = filePath;
  }

  async execute(): Promise<void> {
    this.result = await this.fileService.readFile(this.filePath);
    console.log(`File content of ${this.filePath}:`);
    console.log(this.result);
  }

  getResult(): string | null {
    return this.result;
  }
}

