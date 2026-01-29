import type { IIterator } from '../iterator/IIterator.js';

export interface IProjectComponent {
  getName(): string;
  getDescription(): string;
  add(component: IProjectComponent): void;
  remove(component: IProjectComponent): boolean;
  getChildren(): IProjectComponent[];
  isLeaf(): boolean;
  getIterator(): IIterator<IProjectComponent>;
  display(indent?: number): string;
}
