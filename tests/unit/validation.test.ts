import { describe, it, expect } from '@jest/globals';
import { ScreenshotError, ScreenshotErrorType } from '../../src/types/index.js';

describe('URL validation logic', () => {
  function isValidUrl(url: string): boolean {
    try {
      const parsed = new URL(url);
      return parsed.protocol === 'http:' || parsed.protocol === 'https:';
    } catch {
      return false;
    }
  }

  it('accepts valid https URL', () => {
    expect(isValidUrl('https://example.com')).toBe(true);
  });

  it('accepts valid http URL', () => {
    expect(isValidUrl('http://example.com')).toBe(true);
  });

  it('rejects non-URL string', () => {
    expect(isValidUrl('not-a-url')).toBe(false);
  });

  it('rejects ftp protocol', () => {
    expect(isValidUrl('ftp://example.com')).toBe(false);
  });

  it('rejects empty string', () => {
    expect(isValidUrl('')).toBe(false);
  });

  it('rejects URL without protocol', () => {
    expect(isValidUrl('example.com')).toBe(false);
  });
});

describe('ScreenshotError type discrimination', () => {
  it('INVALID_URL error is distinguishable', () => {
    const err = new ScreenshotError(ScreenshotErrorType.INVALID_URL, '无效的 URL 格式');
    expect(err.type === ScreenshotErrorType.INVALID_URL).toBe(true);
    expect(err.type === ScreenshotErrorType.PAGE_TIMEOUT).toBe(false);
  });

  it('ELEMENT_NOT_FOUND error has correct message', () => {
    const err = new ScreenshotError(
      ScreenshotErrorType.ELEMENT_NOT_FOUND,
      '未找到包含指定文字的元素',
    );
    expect(err.message).toBe('未找到包含指定文字的元素');
    expect(err.type).toBe(ScreenshotErrorType.ELEMENT_NOT_FOUND);
  });

  it('SAVE_FAILED error has correct type', () => {
    const err = new ScreenshotError(
      ScreenshotErrorType.SAVE_FAILED,
      '无法保存截图到指定路径',
    );
    expect(err.type).toBe(ScreenshotErrorType.SAVE_FAILED);
  });
});

describe('timeout parsing', () => {
  it('parses valid integer string', () => {
    const timeout = parseInt('30000', 10);
    expect(isNaN(timeout)).toBe(false);
    expect(timeout).toBe(30000);
  });

  it('detects invalid timeout string', () => {
    const timeout = parseInt('abc', 10);
    expect(isNaN(timeout)).toBe(true);
  });

  it('detects zero timeout as invalid', () => {
    const timeout = parseInt('0', 10);
    expect(timeout <= 0).toBe(true);
  });

  it('detects negative timeout as invalid', () => {
    const timeout = parseInt('-1000', 10);
    expect(timeout <= 0).toBe(true);
  });
});
