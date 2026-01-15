/**
 * Тесты для системы управления доступом к файлам
 */

import { FileServiceProxy } from '../src/services/FileServiceProxy.js';
import { CommandInvoker } from '../src/commands/CommandInvoker.js';
import { ReadFileCommand } from '../src/commands/ReadFileCommand.js';
import { WriteFileCommand } from '../src/commands/WriteFileCommand.js';
import { DeleteFileCommand } from '../src/commands/DeleteFileCommand.js';
import { User, Permission, FileMetadata } from '../src/types/User.js';
import * as fs from 'fs/promises';
import * as path from 'path';

const TEST_DIR = './test-files';

describe('File Access System', () => {
  let fileServiceProxy: FileServiceProxy;
  let invoker: CommandInvoker;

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

  beforeEach(async () => {
    // Очищаем тестовую директорию
    try {
      await fs.rm(TEST_DIR, { recursive: true, force: true });
    } catch {
      // Игнорируем ошибки
    }
    await fs.mkdir(TEST_DIR, { recursive: true });

    fileServiceProxy = new FileServiceProxy(TEST_DIR);
    invoker = new CommandInvoker();

    // Настраиваем права доступа
    fileServiceProxy.setFilePermissions('test.txt', {
      path: 'test.txt',
      owner: 'admin1',
      permissions: [Permission.READ, Permission.WRITE, Permission.DELETE],
    });
  });

  afterEach(async () => {
    // Очищаем тестовую директорию
    try {
      await fs.rm(TEST_DIR, { recursive: true, force: true });
    } catch {
      // Игнорируем ошибки
    }
  });

  describe('Proxy Pattern', () => {
    test('должен разрешить чтение файла пользователю с правами READ', async () => {
      fileServiceProxy.setUser(admin);
      const writeCmd = new WriteFileCommand(fileServiceProxy, 'test.txt', 'test content');
      await invoker.executeCommand(writeCmd);

      fileServiceProxy.setUser(reader);
      const readCmd = new ReadFileCommand(fileServiceProxy, 'test.txt');
      await invoker.executeCommand(readCmd);

      expect(readCmd.getResult()).toBe('test content');
    });

    test('должен запретить запись файла пользователю без прав WRITE', async () => {
      fileServiceProxy.setUser(admin);
      const writeCmd = new WriteFileCommand(fileServiceProxy, 'test.txt', 'initial content');
      await invoker.executeCommand(writeCmd);

      fileServiceProxy.setUser(reader);
      const writeCmd2 = new WriteFileCommand(fileServiceProxy, 'test.txt', 'unauthorized');
      
      await expect(invoker.executeCommand(writeCmd2)).rejects.toThrow('Access denied');
    });

    test('должен запретить удаление файла пользователю без прав DELETE', async () => {
      fileServiceProxy.setUser(admin);
      const writeCmd = new WriteFileCommand(fileServiceProxy, 'test.txt', 'content');
      await invoker.executeCommand(writeCmd);

      fileServiceProxy.setUser(reader);
      const deleteCmd = new DeleteFileCommand(fileServiceProxy, 'test.txt');
      
      await expect(invoker.executeCommand(deleteCmd)).rejects.toThrow('Access denied');
    });

    test('должен выбросить ошибку при отсутствии аутентификации', async () => {
      fileServiceProxy.setUser(null as unknown as User);
      const readCmd = new ReadFileCommand(fileServiceProxy, 'test.txt');
      
      await expect(invoker.executeCommand(readCmd)).rejects.toThrow('User not authenticated');
    });
  });

  describe('Command Pattern', () => {
    test('должен выполнить команду записи файла', async () => {
      fileServiceProxy.setUser(admin);
      const writeCmd = new WriteFileCommand(fileServiceProxy, 'test.txt', 'test content');
      
      await invoker.executeCommand(writeCmd);

      const filePath = path.join(TEST_DIR, 'test.txt');
      const content = await fs.readFile(filePath, 'utf-8');
      expect(content).toBe('test content');
    });

    test('должен выполнить команду чтения файла', async () => {
      fileServiceProxy.setUser(admin);
      const writeCmd = new WriteFileCommand(fileServiceProxy, 'test.txt', 'readable content');
      await invoker.executeCommand(writeCmd);

      const readCmd = new ReadFileCommand(fileServiceProxy, 'test.txt');
      await invoker.executeCommand(readCmd);

      expect(readCmd.getResult()).toBe('readable content');
    });

    test('должен выполнить команду удаления файла', async () => {
      fileServiceProxy.setUser(admin);
      const writeCmd = new WriteFileCommand(fileServiceProxy, 'test.txt', 'content');
      await invoker.executeCommand(writeCmd);

      const deleteCmd = new DeleteFileCommand(fileServiceProxy, 'test.txt');
      await invoker.executeCommand(deleteCmd);

      const filePath = path.join(TEST_DIR, 'test.txt');
      await expect(fs.access(filePath)).rejects.toThrow();
    });

    test('должен отменить операцию записи (undo)', async () => {
      fileServiceProxy.setUser(admin);
      const writeCmd = new WriteFileCommand(fileServiceProxy, 'test.txt', 'new content');
      await invoker.executeCommand(writeCmd);

      await invoker.undo();

      const filePath = path.join(TEST_DIR, 'test.txt');
      await expect(fs.access(filePath)).rejects.toThrow();
    });

    test('должен отменить операцию удаления (undo)', async () => {
      fileServiceProxy.setUser(admin);
      const writeCmd = new WriteFileCommand(fileServiceProxy, 'test.txt', 'content to delete');
      await invoker.executeCommand(writeCmd);

      const deleteCmd = new DeleteFileCommand(fileServiceProxy, 'test.txt');
      await invoker.executeCommand(deleteCmd);

      await invoker.undo();

      const filePath = path.join(TEST_DIR, 'test.txt');
      const content = await fs.readFile(filePath, 'utf-8');
      expect(content).toBe('content to delete');
    });

    test('должен повторить отменённую операцию (redo)', async () => {
      fileServiceProxy.setUser(admin);
      const writeCmd = new WriteFileCommand(fileServiceProxy, 'test.txt', 'content');
      await invoker.executeCommand(writeCmd);

      await invoker.undo();
      await invoker.redo();

      const filePath = path.join(TEST_DIR, 'test.txt');
      const content = await fs.readFile(filePath, 'utf-8');
      expect(content).toBe('content');
    });
  });

  describe('Command Invoker', () => {
    test('должен отслеживать историю команд', async () => {
      fileServiceProxy.setUser(admin);
      
      const writeCmd = new WriteFileCommand(fileServiceProxy, 'test.txt', 'content');
      await invoker.executeCommand(writeCmd);
      
      expect(invoker.getHistoryLength()).toBe(1);

      const deleteCmd = new DeleteFileCommand(fileServiceProxy, 'test.txt');
      await invoker.executeCommand(deleteCmd);
      
      expect(invoker.getHistoryLength()).toBe(2);
    });

    test('должен очищать историю', async () => {
      fileServiceProxy.setUser(admin);
      
      const writeCmd = new WriteFileCommand(fileServiceProxy, 'test.txt', 'content');
      await invoker.executeCommand(writeCmd);
      
      invoker.clearHistory();
      expect(invoker.getHistoryLength()).toBe(0);
    });
  });
});

