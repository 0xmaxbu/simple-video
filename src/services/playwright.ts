import { chromium, type Page } from 'playwright';
import {
  type ScreenshotOptions,
  type ScreenshotResult,
  ScreenshotError,
  ScreenshotErrorType,
} from '../types/index.js';
import { logger } from '../utils/logger.js';

/**
 * Represents a clipping region for screenshot capture
 */
export interface ClipRegion {
  /** X coordinate (left edge) */
  x: number;
  /** Y coordinate (top edge) */
  y: number;
  /** Width in pixels */
  width: number;
  /** Height in pixels */
  height: number;
}

function isValidUrl(url: string): boolean {
  try {
    const parsed = new URL(url);
    return parsed.protocol === 'http:' || parsed.protocol === 'https:';
  } catch {
    return false;
  }
}

/**
 * Calculates the clipping region for a screenshot based on target element position and anchor point
 * 
 * @param elementY - Y coordinate of the target element
 * @param elementHeight - Height of the target element
 * @param screenshotHeight - Height of the screenshot viewport
 * @param anchor - Vertical position anchor (0.0 = top, 1.0 = bottom, 0.5 = center)
 * @param pageHeight - Total page height
 * @param viewportWidth - Width of the viewport in pixels
 * @returns ClipRegion with boundary-adapted coordinates
 */
export function calculateClipRegion(
  elementY: number,
  elementHeight: number,
  screenshotHeight: number,
  anchor: number,
  pageHeight: number,
  viewportWidth: number,
): ClipRegion {
  // Calculate center Y of the element
  const elementCenterY = elementY + elementHeight / 2;

  // Calculate clip start Y: center - (anchor * height)
  let clipY = elementCenterY - anchor * screenshotHeight;

  // Apply boundary adaptation
  if (clipY < 0) {
    clipY = 0;
  } else if (clipY + screenshotHeight > pageHeight) {
    clipY = pageHeight - screenshotHeight;
  }

  return {
    x: 0,
    y: clipY,
    width: viewportWidth,
    height: screenshotHeight,
  };
}

async function locateAndScreenshot(
  page: Page,
  text: string,
  selector: string | undefined,
  output: string,
  timeout: number,
  width?: number,
  height?: number,
  anchor?: number,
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

  // Backward compatibility: if width/height/anchor not provided, use element screenshot
  if (width === undefined || height === undefined || anchor === undefined) {
    try {
      await locator.first().screenshot({ path: output });
    } catch (err) {
      throw new ScreenshotError(
        ScreenshotErrorType.SAVE_FAILED,
        `无法保存截图到指定路径: ${output}`,
        err,
      );
    }
    return;
  }

  // Full-page screenshot with boundary-adaptive clipping
  try {
    const box = await locator.first().boundingBox();
    if (!box) {
      throw new Error('Unable to get element bounding box');
    }

    const pageHeight: number = await page.evaluate(() => {
      // @ts-ignore - evaluated in browser context
      return document.documentElement.scrollHeight;
    });
    const clipRegion = calculateClipRegion(box.y, box.height, height, anchor, pageHeight, width);

    // Scroll to the clip region top
    await page.evaluate((y) => {
      // @ts-ignore - evaluated in browser context
      window.scrollTo(0, y);
    }, clipRegion.y);

    // After scrolling, clip region starts at y=0 relative to viewport
    const viewportClipRegion = {
      ...clipRegion,
      y: 0,
    };

    await page.screenshot({
      path: output,
      fullPage: false,
      clip: viewportClipRegion,
    });
  } catch (err) {
    if (err instanceof ScreenshotError) {
      throw err;
    }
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
  const { url, text, output, selector, timeout, width, height, anchor } = options;

  if (!isValidUrl(url)) {
    throw new ScreenshotError(ScreenshotErrorType.INVALID_URL, '无效的 URL 格式');
  }

  logger.info(`打开页面: ${url}`);
  logger.info(`定位文字: "${text}"`);

  const browser = await chromium.launch({ headless: true });

  try {
    const page = await browser.newPage({
      viewport: width && height ? { width, height } : null,
    });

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

    await locateAndScreenshot(page, text, selector, output, timeout, width, height, anchor);

    logger.success(`截图已保存: ${output}`);

    return { success: true, outputPath: output };
  } finally {
    await browser.close();
  }
}
