import type { IProjectComponent } from '../composite/IProjectComponent.js';
import type { IIterator } from './IIterator.js';

export class ProjectIterator implements IIterator<IProjectComponent> {
  private items: IProjectComponent[] = [];
  private index = 0;

  constructor(root: IProjectComponent) {
    this.collectItems(root);
  }

  private collectItems(component: IProjectComponent): void {
    this.items.push(component);
    for (const child of component.getChildren()) {
      this.collectItems(child);
    }
  }

  hasNext(): boolean {
    return this.index < this.items.length;
  }

  next(): IProjectComponent | undefined {
    if (!this.hasNext()) return undefined;
    return this.items[this.index++];
  }

  current(): IProjectComponent | undefined {
    if (this.index === 0 || this.index > this.items.length) return undefined;
    return this.items[this.index - 1];
  }

  reset(): void {
    this.index = 0;
  }
}
