import pino from 'pino';
import { join } from 'path';
import { mkdir } from 'fs/promises';
import { LOGS_FOLDER } from './constants.js';

let loggerInstance: pino.Logger | null = null;

export async function getLogger(): Promise<pino.Logger> {
  if (loggerInstance === null) {
    try {
      await mkdir(LOGS_FOLDER, { recursive: true });
    } catch (error) {
      if (error instanceof Error) {
        // eslint-disable-next-line no-unused-expressions
        error.message;
      }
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

