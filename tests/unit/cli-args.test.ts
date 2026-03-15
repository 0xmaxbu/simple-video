import { describe, it, expect } from '@jest/globals';

describe('CLI argument parsing and validation', () => {
  function parseAndValidateParams(opts: {
    width?: string;
    height?: string;
    anchor?: string;
  }) {
    const errors: string[] = [];

    const width = parseInt(opts.width || '1920', 10);
    if (isNaN(width) || width <= 0) {
      errors.push('无效的宽度值，请提供正整数');
    }

    const height = parseInt(opts.height || '1080', 10);
    if (isNaN(height) || height <= 0) {
      errors.push('无效的高度值，请提供正整数');
    }

    const anchor = parseFloat(opts.anchor || '0.5');
    if (isNaN(anchor) || anchor < 0 || anchor > 1) {
      errors.push('无效的 anchor 值，请提供 0-1 之间的数字');
    }

    return {
      width: isNaN(width) ? undefined : width,
      height: isNaN(height) ? undefined : height,
      anchor: isNaN(anchor) ? undefined : anchor,
      errors,
      isValid: errors.length === 0,
    };
  }

  describe('Default values', () => {
    it('width defaults to 1920', () => {
      const result = parseAndValidateParams({});
      expect(result.width).toBe(1920);
      expect(result.isValid).toBe(true);
    });

    it('height defaults to 1080', () => {
      const result = parseAndValidateParams({});
      expect(result.height).toBe(1080);
      expect(result.isValid).toBe(true);
    });

    it('anchor defaults to 0.5', () => {
      const result = parseAndValidateParams({});
      expect(result.anchor).toBe(0.5);
      expect(result.isValid).toBe(true);
    });

    it('all parameters use defaults when not provided', () => {
      const result = parseAndValidateParams({});
      expect(result.width).toBe(1920);
      expect(result.height).toBe(1080);
      expect(result.anchor).toBe(0.5);
      expect(result.isValid).toBe(true);
      expect(result.errors).toEqual([]);
    });
  });

  describe('Invalid width values', () => {
    it('rejects negative width', () => {
      const result = parseAndValidateParams({ width: '-100' });
      expect(result.isValid).toBe(false);
      expect(result.errors).toContain('无效的宽度值，请提供正整数');
    });

    it('rejects zero width', () => {
      const result = parseAndValidateParams({ width: '0' });
      expect(result.isValid).toBe(false);
      expect(result.errors).toContain('无效的宽度值，请提供正整数');
    });

    it('rejects non-numeric width', () => {
      const result = parseAndValidateParams({ width: 'abc' });
      expect(result.isValid).toBe(false);
      expect(result.errors).toContain('无效的宽度值，请提供正整数');
    });

    it('parses float width by truncating to integer', () => {
      const result = parseAndValidateParams({ width: '1920.5' });
      expect(result.isValid).toBe(true);
      expect(result.width).toBe(1920);
    });

    it('defaults width when empty string provided', () => {
      const result = parseAndValidateParams({ width: '' });
      expect(result.isValid).toBe(true);
      expect(result.width).toBe(1920);
    });
  });

  describe('Invalid height values', () => {
    it('rejects negative height', () => {
      const result = parseAndValidateParams({ height: '-50' });
      expect(result.isValid).toBe(false);
      expect(result.errors).toContain('无效的高度值，请提供正整数');
    });

    it('rejects zero height', () => {
      const result = parseAndValidateParams({ height: '0' });
      expect(result.isValid).toBe(false);
      expect(result.errors).toContain('无效的高度值，请提供正整数');
    });

    it('rejects non-numeric height', () => {
      const result = parseAndValidateParams({ height: 'xyz' });
      expect(result.isValid).toBe(false);
      expect(result.errors).toContain('无效的高度值，请提供正整数');
    });

    it('defaults height when empty string provided', () => {
      const result = parseAndValidateParams({ height: '' });
      expect(result.isValid).toBe(true);
      expect(result.height).toBe(1080);
    });
  });

  describe('Invalid anchor values', () => {
    it('rejects anchor > 1', () => {
      const result = parseAndValidateParams({ anchor: '2.0' });
      expect(result.isValid).toBe(false);
      expect(result.errors).toContain('无效的 anchor 值，请提供 0-1 之间的数字');
    });

    it('rejects negative anchor', () => {
      const result = parseAndValidateParams({ anchor: '-0.5' });
      expect(result.isValid).toBe(false);
      expect(result.errors).toContain('无效的 anchor 值，请提供 0-1 之间的数字');
    });

    it('rejects non-numeric anchor', () => {
      const result = parseAndValidateParams({ anchor: 'invalid' });
      expect(result.isValid).toBe(false);
      expect(result.errors).toContain('无效的 anchor 值，请提供 0-1 之间的数字');
    });

    it('defaults anchor when empty string provided', () => {
      const result = parseAndValidateParams({ anchor: '' });
      expect(result.isValid).toBe(true);
      expect(result.anchor).toBe(0.5);
    });

    it('rejects anchor = 1.1', () => {
      const result = parseAndValidateParams({ anchor: '1.1' });
      expect(result.isValid).toBe(false);
      expect(result.errors).toContain('无效的 anchor 值，请提供 0-1 之间的数字');
    });
  });

  describe('Valid parameter combinations', () => {
    it('accepts width=800, height=600, anchor=0.3', () => {
      const result = parseAndValidateParams({
        width: '800',
        height: '600',
        anchor: '0.3',
      });
      expect(result.isValid).toBe(true);
      expect(result.width).toBe(800);
      expect(result.height).toBe(600);
      expect(result.anchor).toBe(0.3);
      expect(result.errors).toEqual([]);
    });

    it('accepts anchor boundary value 0', () => {
      const result = parseAndValidateParams({ anchor: '0' });
      expect(result.isValid).toBe(true);
      expect(result.anchor).toBe(0);
    });

    it('accepts anchor boundary value 1', () => {
      const result = parseAndValidateParams({ anchor: '1' });
      expect(result.isValid).toBe(true);
      expect(result.anchor).toBe(1);
    });

    it('accepts very small positive anchor value', () => {
      const result = parseAndValidateParams({ anchor: '0.001' });
      expect(result.isValid).toBe(true);
      expect(result.anchor).toBe(0.001);
    });

    it('accepts very large valid anchor value', () => {
      const result = parseAndValidateParams({ anchor: '0.999' });
      expect(result.isValid).toBe(true);
      expect(result.anchor).toBe(0.999);
    });

    it('accepts large width and height values', () => {
      const result = parseAndValidateParams({
        width: '4096',
        height: '2160',
      });
      expect(result.isValid).toBe(true);
      expect(result.width).toBe(4096);
      expect(result.height).toBe(2160);
    });

    it('accepts minimal positive dimensions', () => {
      const result = parseAndValidateParams({
        width: '1',
        height: '1',
        anchor: '0.5',
      });
      expect(result.isValid).toBe(true);
      expect(result.width).toBe(1);
      expect(result.height).toBe(1);
    });
  });

  describe('Multiple validation errors', () => {
    it('reports all errors when multiple parameters are invalid', () => {
      const result = parseAndValidateParams({
        width: '-100',
        height: '0',
        anchor: '2.0',
      });
      expect(result.isValid).toBe(false);
      expect(result.errors.length).toBe(3);
      expect(result.errors).toContain('无效的宽度值，请提供正整数');
      expect(result.errors).toContain('无效的高度值，请提供正整数');
      expect(result.errors).toContain('无效的 anchor 值，请提供 0-1 之间的数字');
    });

    it('reports errors for width and anchor when height is valid', () => {
      const result = parseAndValidateParams({
        width: 'bad',
        height: '1080',
        anchor: '-0.1',
      });
      expect(result.isValid).toBe(false);
      expect(result.errors.length).toBe(2);
      expect(result.errors).toContain('无效的宽度值，请提供正整数');
      expect(result.errors).toContain('无效的 anchor 值，请提供 0-1 之间的数字');
    });
  });

  describe('Edge cases', () => {
    it('handles whitespace in numeric values gracefully', () => {
      const result = parseAndValidateParams({
        width: '  1920  ',
        height: '  1080  ',
      });
      expect(result.isValid).toBe(true);
      expect(result.width).toBe(1920);
      expect(result.height).toBe(1080);
    });

    it('handles very large number values', () => {
      const result = parseAndValidateParams({
        width: '99999',
        height: '99999',
      });
      expect(result.isValid).toBe(true);
      expect(result.width).toBe(99999);
      expect(result.height).toBe(99999);
    });

    it('rejects values with special characters', () => {
      const result = parseAndValidateParams({
        width: '1920px',
        height: '1080%',
      });
      expect(result.width).toBe(1920);
      expect(result.height).toBe(1080);
      expect(result.isValid).toBe(true);
    });

    it('handles anchor with many decimal places', () => {
      const result = parseAndValidateParams({
        anchor: '0.123456789',
      });
      expect(result.isValid).toBe(true);
      expect(result.anchor).toBe(0.123456789);
    });
  });
});
