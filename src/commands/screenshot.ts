import { Command } from 'commander';
import { takeScreenshot } from '../services/playwright.js';
import { ScreenshotError, ScreenshotErrorType } from '../types/index.js';
import { logger } from '../utils/logger.js';

export function createScreenshotCommand(): Command {
  const cmd = new Command('screenshot');

  cmd
    .description('打开指定 URL，定位包含指定文字的元素，截图保存')
    .argument('<url>', '目标网页地址')
    .argument('<text>', '要定位的文字内容')
    .option('-o, --output <path>', '输出文件路径', './screenshot.png')
    .option('-s, --selector <selector>', 'CSS 选择器限定搜索范围')
    .option('-t, --timeout <ms>', '等待超时（毫秒）', '30000')
    .action(
      async (url: string, text: string, opts: { output: string; selector?: string; timeout: string }) => {
        const timeout = parseInt(opts.timeout, 10);

        if (isNaN(timeout) || timeout <= 0) {
          logger.error('无效的超时时间，请提供正整数毫秒值');
          process.exit(1);
        }

        try {
          await takeScreenshot({
            url,
            text,
            output: opts.output,
            selector: opts.selector,
            timeout,
          });
        } catch (err) {
          if (err instanceof ScreenshotError) {
            logger.error(err.message);
            if (err.type === ScreenshotErrorType.INVALID_URL) {
              process.exit(2);
            }
            process.exit(1);
          }
          const message = err instanceof Error ? err.message : String(err);
          logger.error(`未知错误: ${message}`);
          process.exit(1);
        }
      },
    );

  return cmd;
}
