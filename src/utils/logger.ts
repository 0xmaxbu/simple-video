import { stderr, stdout } from 'node:process';

const isDebug = process.env['DEBUG'] === '1' || process.env['DEBUG'] === 'true';

export const logger = {
  info: (msg: string): void => {
    stdout.write(`[INFO] ${msg}\n`);
  },
  success: (msg: string): void => {
    stdout.write(`✅ ${msg}\n`);
  },
  error: (msg: string): void => {
    stderr.write(`❌ ${msg}\n`);
  },
  warn: (msg: string): void => {
    stderr.write(`⚠️  ${msg}\n`);
  },
  debug: (msg: string): void => {
    if (isDebug) {
      stderr.write(`[DEBUG] ${msg}\n`);
    }
  },
};
