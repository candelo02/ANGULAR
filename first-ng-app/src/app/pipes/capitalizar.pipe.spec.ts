import { CapitalizarPipe } from './capitalizar.pipe';

describe('CapitalizarPipe', () => {
  it('create an instance', () => {
    const pipe = new CapitalizarPipe();
    expect(pipe).toBeTruthy();
  });

  it('should capitalize first letter', () => {
    const pipe = new CapitalizarPipe();
    expect(pipe.transform('hello')).toBe('Hello');
  });

  it('should handle uppercase text', () => {
    const pipe = new CapitalizarPipe();
    expect(pipe.transform('HELLO')).toBe('Hello');
  });

  it('should handle mixed case', () => {
    const pipe = new CapitalizarPipe();
    expect(pipe.transform('hELLo WoRLD')).toBe('Hello world');
  });

  it('should handle empty string', () => {
    const pipe = new CapitalizarPipe();
    expect(pipe.transform('')).toBe('');
  });
});
