import type { IProjectComponent } from './IProjectComponent.js';
import type { IIterator } from '../iterator/IIterator.js';
import { ProjectIterator } from '../iterator/ProjectIterator.js';

export class Task implements IProjectComponent {
  constructor(
    private readonly name: string,
    private readonly description: string,
    private status: 'pending' | 'in_progress' | 'done' = 'pending'
  ) {}

  getName(): string {
    return this.name;
  }

  getDescription(): string {
    return this.description;
  }

  getStatus(): string {
    return this.status;
  }

  setStatus(status: 'pending' | 'in_progress' | 'done'): void {
    this.status = status;
  }

  add(): void {
    throw new Error('Нельзя добавлять дочерние элементы к задаче');
  }

  remove(): boolean {
    return false;
  }

  getChildren(): IProjectComponent[] {
    return [];
  }

  isLeaf(): boolean {
    return true;
  }

  getIterator(): IIterator<IProjectComponent> {
    return new ProjectIterator(this);
  }

  display(indent = 0): string {
    const prefix = '  '.repeat(indent);
    return `${prefix}[Задача] ${this.name} (${this.status})\n${prefix}  ${this.description}`;
  }
}
