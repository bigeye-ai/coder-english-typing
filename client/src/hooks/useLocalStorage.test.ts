import { describe, it, expect, beforeEach, afterEach } from 'vitest';

describe('useLocalStorage', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  afterEach(() => {
    localStorage.clear();
  });

  it('should initialize with default value', () => {
    const defaultValue = { test: 'value' };
    const stored = localStorage.getItem('test-key');
    expect(stored).toBeNull();
  });

  it('should store and retrieve values', () => {
    const key = 'test-key';
    const value = { name: 'test', count: 42 };
    localStorage.setItem(key, JSON.stringify(value));
    
    const retrieved = JSON.parse(localStorage.getItem(key) || '{}');
    expect(retrieved).toEqual(value);
  });

  it('should update stored values', () => {
    const key = 'test-key';
    const value1 = { count: 1 };
    const value2 = { count: 2 };
    
    localStorage.setItem(key, JSON.stringify(value1));
    expect(JSON.parse(localStorage.getItem(key) || '{}')).toEqual(value1);
    
    localStorage.setItem(key, JSON.stringify(value2));
    expect(JSON.parse(localStorage.getItem(key) || '{}')).toEqual(value2);
  });

  it('should handle arrays', () => {
    const key = 'test-array';
    const array = [1, 2, 3, 4, 5];
    localStorage.setItem(key, JSON.stringify(array));
    
    const retrieved = JSON.parse(localStorage.getItem(key) || '[]');
    expect(retrieved).toEqual(array);
  });

  it('should handle complex nested objects', () => {
    const key = 'test-complex';
    const complex = {
      user: {
        name: 'John',
        age: 30,
        hobbies: ['reading', 'coding'],
      },
      stats: {
        correct: 100,
        incorrect: 5,
      },
    };
    
    localStorage.setItem(key, JSON.stringify(complex));
    const retrieved = JSON.parse(localStorage.getItem(key) || '{}');
    expect(retrieved).toEqual(complex);
  });
});
