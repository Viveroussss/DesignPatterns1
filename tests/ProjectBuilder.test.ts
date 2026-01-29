import { ProjectBuilder } from '../src/builder/ProjectBuilder.js';
import { Project } from '../src/composite/Project.js';
import { Phase } from '../src/composite/Phase.js';
import { Task } from '../src/composite/Task.js';
import { ProjectIterator } from '../src/iterator/ProjectIterator.js';

describe('ProjectBuilder', () => {
  it('создаёт проект поэтапно', () => {
    const project = new ProjectBuilder()
      .setName('Тест')
      .setDescription('Описание')
      .addPhase('Фаза 1', 'Описание фазы')
      .addTask('Задача 1', 'Описание задачи')
      .build();

    expect(project.getName()).toBe('Тест');
    expect(project.getDescription()).toBe('Описание');
    expect(project.getChildren()).toHaveLength(1);
    const phase = project.getChildren()[0];
    expect(phase.getName()).toBe('Фаза 1');
    expect(phase.getChildren()).toHaveLength(1);
    expect(phase.getChildren()[0].getName()).toBe('Задача 1');
  });

  it('возвращает проект сдефолтным именем при пустом build', () => {
    const project = new ProjectBuilder().build();
    expect(project.getName()).toBe('Без названия');
  });
});

describe('Composite', () => {
  it('Project, Phase и Task образуют дерево', () => {
    const project = new Project('П', 'Описание');
    const phase = new Phase('Фаза', 'Описание фазы');
    phase.add(new Task('Задача', 'Описание'));
    project.add(phase);

    expect(project.isLeaf()).toBe(false);
    expect(phase.isLeaf()).toBe(false);
    expect(project.getChildren()[0].getChildren()[0].isLeaf()).toBe(true);
  });
});

describe('ProjectIterator', () => {
  it('обходит все элементы в глубину', () => {
    const project = new Project('П', 'Описание');
    const phase = new Phase('Фаза', 'Описание');
    phase.add(new Task('Задача 1', 'Описание 1'));
    phase.add(new Task('Задача 2', 'Описание 2'));
    project.add(phase);

    const iterator = new ProjectIterator(project);
    const names: string[] = [];
    while (iterator.hasNext()) {
      const item = iterator.next();
      if (item) names.push(item.getName());
    }
    expect(names).toEqual(['П', 'Фаза', 'Задача 1', 'Задача 2']);
  });

  it('reset() сбрасывает итератор', () => {
    const task = new Task('T', 'D');
    const iterator = new ProjectIterator(task);
    iterator.next();
    iterator.reset();
    expect(iterator.hasNext()).toBe(true);
    expect(iterator.next()?.getName()).toBe('T');
  });
});
