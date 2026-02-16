import { add } from './math';

describe('Math function', () => {
    it('should add two numbers', () => {
        expect(add(2, 3)).toBe(5);
    });

    it('should handle negative numbers', () => {
        expect(add(-1, 6)).toBe(5);
    });
});
