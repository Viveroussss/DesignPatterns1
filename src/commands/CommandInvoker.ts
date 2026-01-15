import { ICommand } from '../interfaces/ICommand.js';

export class CommandInvoker {
  private commandHistory: ICommand[] = [];
  private undoHistory: ICommand[] = [];

  async executeCommand(command: ICommand): Promise<void> {
    try {
      await command.execute();
      this.commandHistory.push(command);
      this.undoHistory = [];
    } catch (error) {
      console.error(`Command execution failed: ${error instanceof Error ? error.message : String(error)}`);
      throw error;
    }
  }

  async undo(): Promise<void> {
    if (this.commandHistory.length === 0) {
      console.log('No commands to undo');
      return;
    }

    const lastCommand = this.commandHistory.pop();
    if (lastCommand && lastCommand.undo) {
      try {
        await lastCommand.undo();
        this.undoHistory.push(lastCommand);
      } catch (error) {
        this.commandHistory.push(lastCommand);
        console.error(`Undo failed: ${error instanceof Error ? error.message : String(error)}`);
        throw error;
      }
    } else {
      console.log('Command does not support undo');
    }
  }

  async redo(): Promise<void> {
    if (this.undoHistory.length === 0) {
      console.log('No commands to redo');
      return;
    }

    const lastUndoneCommand = this.undoHistory.pop();
    if (lastUndoneCommand) {
      await this.executeCommand(lastUndoneCommand);
    }
  }

  clearHistory(): void {
    this.commandHistory = [];
    this.undoHistory = [];
  }

  getHistoryLength(): number {
    return this.commandHistory.length;
  }
}

