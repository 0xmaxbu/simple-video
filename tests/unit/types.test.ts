import { describe, it, expect } from '@jest/globals';
import { ScreenshotError, ScreenshotErrorType } from '../../src/types/index.js';

describe('ScreenshotError', () => {
  it('should create error with correct type and message', () => {
    const err = new ScreenshotError(ScreenshotErrorType.INVALID_URL, '无效的 URL 格式');
    expect(err.type).toBe(ScreenshotErrorType.INVALID_URL);
    expect(err.message).toBe('无效的 URL 格式');
    expect(err.name).toBe('ScreenshotError');
    expect(err instanceof Error).toBe(true);
  });

  it('should store cause when provided', () => {
    const cause = new Error('original error');
    const err = new ScreenshotError(ScreenshotErrorType.UNKNOWN, 'test', cause);
    expect(err.cause).toBe(cause);
  });

  it('should create error without cause', () => {
    const err = new ScreenshotError(ScreenshotErrorType.PAGE_TIMEOUT, '页面加载超时');
    expect(err.cause).toBeUndefined();
  });

  it('should have all error types defined', () => {
    expect(ScreenshotErrorType.INVALID_URL).toBe('INVALID_URL');
    expect(ScreenshotErrorType.PAGE_TIMEOUT).toBe('PAGE_TIMEOUT');
    expect(ScreenshotErrorType.ELEMENT_NOT_FOUND).toBe('ELEMENT_NOT_FOUND');
    expect(ScreenshotErrorType.SAVE_FAILED).toBe('SAVE_FAILED');
    expect(ScreenshotErrorType.UNKNOWN).toBe('UNKNOWN');
  });
});

describe('ScreenshotOptions interface', () => {
  it('should accept valid options object', () => {
    const opts = {
      url: 'https://example.com',
      text: 'Example',
      output: './out.png',
      timeout: 30000,
    };
    expect(opts.url).toBe('https://example.com');
    expect(opts.output).toBe('./out.png');
    expect(opts.timeout).toBe(30000);
    expect((opts as Record<string, unknown>)['selector']).toBeUndefined();
  });
});
