/**
 * Options for the screenshot command
 */
export interface ScreenshotOptions {
  /** Target URL to navigate to */
  url: string;
  /** Text to locate on the page */
  text: string;
  /** Output file path (default: ./screenshot.png) */
  output: string;
  /** Optional CSS selector to scope the search */
  selector?: string;
  /** Timeout in milliseconds (default: 30000) */
  timeout: number;
  /** Screenshot width in pixels (default: 1920) */
  width?: number;
  /** Screenshot height in pixels (default: 1080) */
  height?: number;
  /**
   * Vertical position of target text in screenshot (0.0 - 1.0)
   * 0.0 = target at top edge, 1.0 = target at bottom edge
   * Default: 0.5 (centered)
   */
  anchor?: number;
}

/**
 * Result returned after taking a screenshot
 */
export interface ScreenshotResult {
  /** Whether the screenshot was successful */
  success: boolean;
  /** Path where the screenshot was saved */
  outputPath: string;
  /** Error message if unsuccessful */
  error?: string;
}

/**
 * Error types for the screenshot operation
 */
export enum ScreenshotErrorType {
  INVALID_URL = 'INVALID_URL',
  PAGE_TIMEOUT = 'PAGE_TIMEOUT',
  ELEMENT_NOT_FOUND = 'ELEMENT_NOT_FOUND',
  SAVE_FAILED = 'SAVE_FAILED',
  UNKNOWN = 'UNKNOWN',
}

/**
 * Custom error class for screenshot operations
 */
export class ScreenshotError extends Error {
  constructor(
    public readonly type: ScreenshotErrorType,
    message: string,
    public readonly cause?: unknown,
  ) {
    super(message);
    this.name = 'ScreenshotError';
  }
}
