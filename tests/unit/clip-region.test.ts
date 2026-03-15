import { describe, it, expect } from '@jest/globals';
import { calculateClipRegion } from '../../src/services/playwright.js';

describe('calculateClipRegion', () => {
  describe('basic calculations with standard parameters', () => {
    it('centers element with anchor=0.5', () => {
      // Element at y=500, height=100, center=550
      // screenshotHeight=600, anchor=0.5
      // clipY = 550 - 0.5*600 = 550 - 300 = 250
      const result = calculateClipRegion(
        500, // elementY
        100, // elementHeight
        600, // screenshotHeight
        0.5, // anchor
        2000, // pageHeight
        1920, // viewportWidth
      );

      expect(result.x).toBe(0);
      expect(result.y).toBe(250);
      expect(result.width).toBe(1920);
      expect(result.height).toBe(600);
    });

    it('places element at top with anchor=0', () => {
      // Element at y=500, height=100, center=550
      // screenshotHeight=600, anchor=0
      // clipY = 550 - 0*600 = 550
      const result = calculateClipRegion(
        500, // elementY
        100, // elementHeight
        600, // screenshotHeight
        0, // anchor
        2000, // pageHeight
        1920, // viewportWidth
      );

      expect(result.y).toBe(550);
      expect(result.height).toBe(600);
    });

    it('places element at bottom with anchor=1', () => {
      // Element at y=500, height=100, center=550
      // screenshotHeight=600, anchor=1
      // clipY = 550 - 1*600 = 550 - 600 = -50
      // But would be clamped to 0 due to boundary adaptation
      const result = calculateClipRegion(
        500, // elementY
        100, // elementHeight
        600, // screenshotHeight
        1, // anchor
        2000, // pageHeight
        1920, // viewportWidth
      );

      expect(result.y).toBe(0);
      expect(result.height).toBe(600);
    });
  });

  describe('boundary adaptation - top overflow', () => {
    it('clamps clipY to 0 when calculation results in negative', () => {
      // Element at y=100, height=50, center=125
      // screenshotHeight=600, anchor=0.5
      // clipY = 125 - 0.5*600 = 125 - 300 = -175 (overflow)
      // Should clamp to 0
      const result = calculateClipRegion(
        100, // elementY
        50, // elementHeight
        600, // screenshotHeight
        0.5, // anchor
        2000, // pageHeight
        1920, // viewportWidth
      );

      expect(result.y).toBe(0);
      expect(result.height).toBe(600);
    });

    it('clamps to 0 when element near top with anchor=1', () => {
      // Element at y=100, height=50, center=125
      // screenshotHeight=600, anchor=1
      // clipY = 125 - 600 = -475
      // Should clamp to 0
      const result = calculateClipRegion(
        100, // elementY
        50, // elementHeight
        600, // screenshotHeight
        1, // anchor
        2000, // pageHeight
        1920, // viewportWidth
      );

      expect(result.y).toBe(0);
    });
  });

  describe('boundary adaptation - bottom overflow', () => {
    it('adjusts clipY when bottom would exceed pageHeight', () => {
      // Element at y=1700, height=100, center=1750
      // screenshotHeight=600, anchor=0.5
      // clipY = 1750 - 300 = 1450
      // clipY + height = 1450 + 600 = 2050 > 2000 (pageHeight)
      // Adjust: clipY = 2000 - 600 = 1400
      const result = calculateClipRegion(
        1700, // elementY
        100, // elementHeight
        600, // screenshotHeight
        0.5, // anchor
        2000, // pageHeight
        1920, // viewportWidth
      );

      expect(result.y).toBe(1400);
      expect(result.y + result.height).toBeLessThanOrEqual(2000);
    });

    it('clamps to pageHeight-screenshotHeight when anchor=0 near bottom', () => {
      // Element at y=1900, height=50, center=1925
      // screenshotHeight=600, anchor=0
      // clipY = 1925
      // clipY + height = 1925 + 600 = 2525 > 2000
      // Adjust: clipY = 2000 - 600 = 1400
      const result = calculateClipRegion(
        1900, // elementY
        50, // elementHeight
        600, // screenshotHeight
        0, // anchor
        2000, // pageHeight
        1920, // viewportWidth
      );

      expect(result.y).toBe(1400);
      expect(result.y + result.height).toBe(2000);
    });

    it('handles element at very bottom with anchor=0', () => {
      // Element at y=1950, height=50
      // screenshotHeight=600, anchor=0
      // clipY = 1975
      // Would overflow, adjust to pageHeight - height = 2000 - 600 = 1400
      const result = calculateClipRegion(
        1950, // elementY
        50, // elementHeight
        600, // screenshotHeight
        0, // anchor
        2000, // pageHeight
        1920, // viewportWidth
      );

      expect(result.y).toBe(1400);
    });
  });

  describe('viewport width parameter', () => {
    it('respects different viewport widths', () => {
      const result1920 = calculateClipRegion(500, 100, 600, 0.5, 2000, 1920);
      const result1440 = calculateClipRegion(500, 100, 600, 0.5, 2000, 1440);
      const result768 = calculateClipRegion(500, 100, 600, 0.5, 2000, 768);

      expect(result1920.width).toBe(1920);
      expect(result1440.width).toBe(1440);
      expect(result768.width).toBe(768);
    });

    it('x coordinate is always 0', () => {
      const result = calculateClipRegion(500, 100, 600, 0.5, 2000, 1920);
      expect(result.x).toBe(0);
    });
  });

  describe('anchor variations', () => {
    it('handles anchor=0.25 (quarter from top)', () => {
      // Element at y=500, height=100, center=550
      // screenshotHeight=600, anchor=0.25
      // clipY = 550 - 0.25*600 = 550 - 150 = 400
      const result = calculateClipRegion(500, 100, 600, 0.25, 2000, 1920);

      expect(result.y).toBe(400);
    });

    it('handles anchor=0.75 (three quarters)', () => {
      // Element at y=500, height=100, center=550
      // screenshotHeight=600, anchor=0.75
      // clipY = 550 - 0.75*600 = 550 - 450 = 100
      const result = calculateClipRegion(500, 100, 600, 0.75, 2000, 1920);

      expect(result.y).toBe(100);
    });

    it('handles very small anchor values', () => {
      // Element at y=500, height=100, center=550
      // screenshotHeight=600, anchor=0.1
      // clipY = 550 - 0.1*600 = 550 - 60 = 490
      const result = calculateClipRegion(500, 100, 600, 0.1, 2000, 1920);

      expect(result.y).toBe(490);
    });
  });

  describe('edge cases with small page heights', () => {
    it('handles page height equal to screenshot height', () => {
      // When page and screenshot are same height, clipping region should fit
      const result = calculateClipRegion(200, 100, 500, 0.5, 500, 1920);

      expect(result.y + result.height).toBeLessThanOrEqual(500);
    });

    it('handles page height less than screenshot height', () => {
      // If page is smaller than screenshot, should still clamp properly
      const result = calculateClipRegion(100, 50, 600, 0.5, 300, 1920);

      // clipY = 125 - 300 = -175, clamped to 0
      // But height should not exceed page height
      expect(result.y).toBe(0);
      expect(result.height).toBe(600); // Function returns requested height
    });

    it('handles very tall elements', () => {
      // Element with large height
      const result = calculateClipRegion(500, 500, 600, 0.5, 2000, 1920);

      // Element center = 500 + 250 = 750
      // clipY = 750 - 300 = 450
      expect(result.y).toBe(450);
    });
  });

  describe('element positioning edge cases', () => {
    it('handles element at top of page', () => {
      const result = calculateClipRegion(0, 100, 600, 0.5, 2000, 1920);

      // Center = 0 + 50 = 50
      // clipY = 50 - 300 = -250, clamped to 0
      expect(result.y).toBe(0);
    });

    it('handles element at bottom of page', () => {
      const result = calculateClipRegion(1950, 50, 600, 0.5, 2000, 1920);

      // Center = 1975
      // clipY = 1975 - 300 = 1675
      // 1675 + 600 = 2275 > 2000, adjust to 1400
      expect(result.y).toBe(1400);
      expect(result.y + result.height).toBe(2000);
    });

    it('handles element in exact middle with anchor=0.5', () => {
      const result = calculateClipRegion(700, 100, 600, 0.5, 1400, 1920);

      // Center = 750
      // clipY = 750 - 300 = 450
      expect(result.y).toBe(450);
      expect(result.y + result.height).toBe(1050);
    });
  });

  describe('return value structure', () => {
    it('returns object with all required properties', () => {
      const result = calculateClipRegion(500, 100, 600, 0.5, 2000, 1920);

      expect(result).toHaveProperty('x');
      expect(result).toHaveProperty('y');
      expect(result).toHaveProperty('width');
      expect(result).toHaveProperty('height');
    });

    it('all properties are non-negative numbers', () => {
      const result = calculateClipRegion(500, 100, 600, 0.5, 2000, 1920);

      expect(typeof result.x).toBe('number');
      expect(typeof result.y).toBe('number');
      expect(typeof result.width).toBe('number');
      expect(typeof result.height).toBe('number');

      expect(result.x).toBeGreaterThanOrEqual(0);
      expect(result.y).toBeGreaterThanOrEqual(0);
      expect(result.width).toBeGreaterThan(0);
      expect(result.height).toBeGreaterThan(0);
    });
  });
});
