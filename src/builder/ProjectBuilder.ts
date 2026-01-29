import { Project } from '../composite/Project.js';
import { Phase } from '../composite/Phase.js';
import { Task } from '../composite/Task.js';
import type { IProjectComponent } from '../composite/IProjectComponent.js';

interface PhaseData {
  name: string;
  description: string;
  tasks: { name: string; description: string }[];
}

export class ProjectBuilder {
  private name = '';
  private description = '';
  private phases: PhaseData[] = [];

  setName(name: string): this {
    this.name = name;
    return this;
  }

  setDescription(description: string): this {
    this.description = description;
    return this;
  }

  addPhase(name: string, description: string): this {
    this.phases.push({ name, description, tasks: [] });
    return this;
  }

  addTask(name: string, description: string): this {
    if (this.phases.length === 0) {
      this.addPhase('Основные задачи', '');
    }
    const last = this.phases[this.phases.length - 1];
    if (last) last.tasks.push({ name, description });
    return this;
  }

  build(): IProjectComponent {
    const project = new Project(
      this.name || 'Без названия',
      this.description || ''
    );

    for (const p of this.phases) {
      const phase = new Phase(p.name, p.description);
      for (const t of p.tasks) {
        phase.add(new Task(t.name, t.description));
      }
      project.add(phase);
    }

    return project;
  }

  reset(): this {
    this.name = '';
    this.description = '';
    this.phases = [];
    return this;
  }
}
