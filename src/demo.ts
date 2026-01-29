import { ProjectBuilder } from './builder/ProjectBuilder.js';
import type { IProjectComponent } from './composite/IProjectComponent.js';

const project: IProjectComponent = new ProjectBuilder()
  .setName('Разработка веб-приложения')
  .setDescription('Клиент-серверное приложение: анализ, разработка и тестирование')
  .addPhase('Анализ', 'Сбор требований и проектирование')
  .addTask('Сбор требований', 'Интервью с заказчиком')
  .addTask('Проектирование API', 'REST endpoints и контракты')
  .addPhase('Разработка', 'Реализация функционала')
  .addTask('Бэкенд', 'Node.js + Express')
  .addTask('Фронтенд', 'React + TypeScript')
  .addPhase('Тестирование', 'Проверка качества')
  .addTask('Unit-тесты', 'Jest для модулей')
  .addTask('E2E', 'Playwright сценарии')
  .build();

console.log('=== Структура проекта (Composite) ===\n');
console.log(project.display());

console.log('\n=== Обход всех элементов (Iterator) ===\n');
const iterator = project.getIterator();
while (iterator.hasNext()) {
  const component = iterator.next();
  if (component) {
    const type =
      component === project
        ? 'Проект'
        : component.isLeaf()
          ? 'Задача'
          : 'Фаза';
    console.log(`[${type}] ${component.getName()}`);
  }
}
