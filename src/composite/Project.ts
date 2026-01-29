import type { IProjectComponent } from './IProjectComponent.js';
import type { IIterator } from '../iterator/IIterator.js';
import { ProjectIterator } from '../iterator/ProjectIterator.js';

export class Project implements IProjectComponent {
  private readonly children: IProjectComponent[] = [];

  constructor(
    private readonly name: string,
    private readonly description: string
  ) {}

  getName(): string {
    return this.name;
  }

  getDescription(): string {
    return this.description;
  }

  add(component: IProjectComponent): void {
    this.children.push(component);
  }

  remove(component: IProjectComponent): boolean {
    const index = this.children.indexOf(component);
    if (index === -1) return false;
    this.children.splice(index, 1);
    return true;
  }

  getChildren(): IProjectComponent[] {
    return [...this.children];
  }

  isLeaf(): boolean {
    return false;
  }

  getIterator(): IIterator<IProjectComponent> {
    return new ProjectIterator(this);
  }

  display(indent = 0): string {
    const prefix = '  '.repeat(indent);
    let result = `${prefix}[Проект] ${this.name}\n${prefix}  ${this.description}\n`;
    for (const child of this.children) {
      result += child.display(indent + 1) + '\n';
    }
    return result.trimEnd();
  }
}
