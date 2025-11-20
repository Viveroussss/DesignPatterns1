import pino from 'pino';
import { join } from 'path';
import { LOGS_FOLDER } from './constants.js';
import { mkdir } from 'fs/promises';

let loggerInstance: pino.Logger | null = null;

export async function getLogger(): Promise<pino.Logger> {
  if (loggerInstance === null) {
    try {
      await mkdir(LOGS_FOLDER, { recursive: true });
    } catch {
    }
    loggerInstance = pino({
      level: 'info',
      transport: {
        targets: [
          {
            target: 'pino-pretty',
            options: {
              colorize: true,
            },
            level: 'info',
          },
          {
            target: 'pino/file',
            options: {
              destination: join(LOGS_FOLDER, 'app.log'),
            },
            level: 'info',
          },
        ],
      },
    });
  }
  return loggerInstance;
}

