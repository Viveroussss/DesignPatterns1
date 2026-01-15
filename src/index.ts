import { FileServiceProxy } from './services/FileServiceProxy.js';
import { CommandInvoker } from './commands/CommandInvoker.js';
import { ReadFileCommand } from './commands/ReadFileCommand.js';
import { WriteFileCommand } from './commands/WriteFileCommand.js';
import { DeleteFileCommand } from './commands/DeleteFileCommand.js';
import { User, Permission, FileMetadata } from './types/User.js';

async function main() {
  console.log('=== Система управления доступом к файлам ===\n');

  const fileServiceProxy = new FileServiceProxy('./files');

  const admin: User = {
    id: 'admin1',
    name: 'Admin',
    permissions: [Permission.READ, Permission.WRITE, Permission.DELETE],
  };

  const reader: User = {
    id: 'user1',
    name: 'Reader',
    permissions: [Permission.READ],
  };

  const writer: User = {
    id: 'user2',
    name: 'Writer',
    permissions: [Permission.READ, Permission.WRITE],
  };

  fileServiceProxy.setFilePermissions('document.txt', {
    path: 'document.txt',
    owner: 'admin1',
    permissions: [Permission.READ, Permission.WRITE, Permission.DELETE],
  });

  fileServiceProxy.setFilePermissions('readonly.txt', {
    path: 'readonly.txt',
    owner: 'admin1',
    permissions: [Permission.READ],
  });

  fileServiceProxy.setFilePermissions('shared.txt', {
    path: 'shared.txt',
    owner: 'admin1',
    permissions: [Permission.READ, Permission.WRITE],
  });

  const invoker = new CommandInvoker();

  console.log('--- Пример 1: Администратор создаёт файл ---');
  fileServiceProxy.setUser(admin);
  const writeCommand1 = new WriteFileCommand(
    fileServiceProxy,
    'document.txt',
    'This is a document created by admin',
  );
  await invoker.executeCommand(writeCommand1);
  console.log('');

  console.log('--- Пример 2: Пользователь читает файл ---');
  fileServiceProxy.setUser(reader);
  const readCommand1 = new ReadFileCommand(fileServiceProxy, 'document.txt');
  await invoker.executeCommand(readCommand1);
  console.log('');

  console.log('--- Пример 3: Попытка записи без прав ---');
  try {
    const writeCommand2 = new WriteFileCommand(
      fileServiceProxy,
      'document.txt',
      'Unauthorized write attempt',
    );
    await invoker.executeCommand(writeCommand2);
  } catch (error) {
    console.log(`Ожидаемая ошибка: ${error instanceof Error ? error.message : String(error)}\n`);
  }

  console.log('--- Пример 4: Пользователь с правами на запись изменяет файл ---');
  fileServiceProxy.setUser(writer);
  const writeCommand3 = new WriteFileCommand(
    fileServiceProxy,
    'shared.txt',
    'Content written by writer user',
  );
  await invoker.executeCommand(writeCommand3);
  console.log('');

  console.log('--- Пример 5: Отмена операции (undo) ---');
  await invoker.undo();
  console.log('');

  console.log('--- Пример 6: Повтор операции (redo) ---');
  await invoker.redo();
  console.log('');

  console.log('--- Пример 7: Администратор удаляет файл ---');
  fileServiceProxy.setUser(admin);
  const deleteCommand = new DeleteFileCommand(fileServiceProxy, 'document.txt');
  await invoker.executeCommand(deleteCommand);
  console.log('');

  console.log('--- Пример 8: Отмена удаления ---');
  await invoker.undo();
  console.log('');

  console.log('=== Демонстрация завершена ===');
}

main().catch((error) => {
  console.error('Ошибка:', error);
  process.exit(1);
});

