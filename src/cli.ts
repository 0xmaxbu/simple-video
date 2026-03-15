#!/usr/bin/env node
import { Command } from 'commander';
import { createScreenshotCommand } from './commands/screenshot.js';

const program = new Command();

program
  .name('simple-video')
  .description('使用 Playwright 打开网页，定位指定文字后截图的 CLI 工具')
  .version('1.0.0');

program.addCommand(createScreenshotCommand());

program.parse(process.argv);
