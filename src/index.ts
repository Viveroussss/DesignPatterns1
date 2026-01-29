// Composite: структура проекта
export { IProjectComponent } from './composite/IProjectComponent.js';
export { Project } from './composite/Project.js';
export { Phase } from './composite/Phase.js';
export { Task } from './composite/Task.js';

// Iterator: обход элементов проекта
export { IIterator } from './iterator/IIterator.js';
export { ProjectIterator } from './iterator/ProjectIterator.js';

// Builder: поэтапное создание проекта
export { ProjectBuilder } from './builder/ProjectBuilder.js';
