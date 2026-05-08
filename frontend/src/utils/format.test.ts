import { describe, it, expect } from 'vitest';
import { truncate, viewCountFormat, pluralize } from './format';

describe('format utilities', () => {
  describe('truncate', () => {
    it('should return short text unchanged', () => {
      expect(truncate('hello', 100)).toBe('hello');
    });

    it('should truncate long text', () => {
      const long = 'a b c d e f g h i j k l m n o p';
      const result = truncate(long, 10);
      expect(result.length).toBeLessThanOrEqual(13);
      expect(result).toContain('...');
    });
  });

  describe('viewCountFormat', () => {
    it('should format numbers under 1000', () => {
      expect(viewCountFormat(999)).toBe('999');
    });

    it('should format thousands', () => {
      expect(viewCountFormat(1500)).toBe('1.5k');
    });

    it('should format ten-thousands', () => {
      expect(viewCountFormat(15000)).toBe('1.5w');
    });
  });

  describe('pluralize', () => {
    it('should return singular for count 1', () => {
      expect(pluralize(1, 'article')).toBe('article');
    });

    it('should return plural for other counts', () => {
      expect(pluralize(5, 'article')).toBe('articles');
    });
  });
});
