import { chromium, type Page } from 'playwright';
import {
  type ScreenshotOptions,
  type ScreenshotResult,
  ScreenshotError,
  ScreenshotErrorType,
} from '../types/index.js';
import { logger } from '../utils/logger.js';

function isValidUrl(url: string): boolean {
  try {
    const parsed = new URL(url);
    return parsed.protocol === 'http:' || parsed.protocol === 'https:';
  } catch {
    return false;
  }
}

async function locateAndScreenshot(
  page: Page,
  text: string,
  selector: string | undefined,
  output: string,
  timeout: number,
): Promise<void> {
  const locator = selector
    ? page.locator(selector).getByText(text)
    : page.getByText(text);

  try {
    await locator.first().waitFor({ timeout });
  } catch {
    throw new ScreenshotError(
      ScreenshotErrorType.ELEMENT_NOT_FOUND,
      `未找到包含指定文字的元素: "${text}"`,
    );
  }

  try {
    await locator.first().screenshot({ path: output });
  } catch (err) {
    throw new ScreenshotError(
      ScreenshotErrorType.SAVE_FAILED,
      `无法保存截图到指定路径: ${output}`,
      err,
    );
  }
}

export async function takeScreenshot(
  options: ScreenshotOptions,
): Promise<ScreenshotResult> {
  const { url, text, output, selector, timeout } = options;

  if (!isValidUrl(url)) {
    throw new ScreenshotError(ScreenshotErrorType.INVALID_URL, '无效的 URL 格式');
  }

  logger.info(`打开页面: ${url}`);
  logger.info(`定位文字: "${text}"`);

  const browser = await chromium.launch({ headless: true });

  try {
    const page = await browser.newPage();

    try {
      await page.goto(url, { timeout, waitUntil: 'domcontentloaded' });
    } catch (err) {
      const message = err instanceof Error ? err.message : String(err);
      if (message.includes('timeout') || message.includes('Timeout')) {
        throw new ScreenshotError(
          ScreenshotErrorType.PAGE_TIMEOUT,
          '页面加载超时',
          err,
        );
      }
      throw new ScreenshotError(
        ScreenshotErrorType.UNKNOWN,
        `无法访问页面: ${message}`,
        err,
      );
    }

    await locateAndScreenshot(page, text, selector, output, timeout);

    logger.success(`截图已保存: ${output}`);

    return { success: true, outputPath: output };
  } finally {
    await browser.close();
  }
}
