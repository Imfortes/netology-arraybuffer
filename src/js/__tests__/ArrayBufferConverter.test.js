import ArrayBufferConverter from '../classes/ArrayBufferConverter';

function getBuffer() {
  const data = '{"data":{"user":{"id":1,"name":"Hitman","level":10}}}';
  return (input => {
    const buffer = new ArrayBuffer(data.length * 2);
    const bufferView = new Uint16Array(buffer);
    for (let i = 0; i < input.length; i++) {
      bufferView[i] = input.charCodeAt(i);
    }
    return buffer;
  })(data);
}

describe('ArrayBufferConverter', () => {
  let converter;

  beforeEach(() => {
    converter = new ArrayBufferConverter();
  });

  test('should load ArrayBuffer correctly', () => {
    const buffer = getBuffer();
    converter.load(buffer);
    expect(converter.buffer).toBe(buffer);
  });

  test('should throw error if load is called with non-ArrayBuffer', () => {
    expect(() => converter.load('not a buffer')).toThrow('Должен быть ArrayBuffer');
    expect(() => converter.load(null)).toThrow('Должен быть ArrayBuffer');
    expect(() => converter.load({})).toThrow('Должен быть ArrayBuffer');
  });

  test('should convert ArrayBuffer to original string', () => {
    const originalString = '{"data":{"user":{"id":1,"name":"Hitman","level":10}}}';
    const buffer = getBuffer();
    converter.load(buffer);
    const result = converter.toString();
    expect(result).toBe(originalString);
  });

  test('should throw error if toString is called before load', () => {
    expect(() => converter.toString()).toThrow('Пусто. Сначала вызвать load()');
  });

  test('should handle empty string', () => {
    const emptyBuffer = new ArrayBuffer(0);
    converter.load(emptyBuffer);
    expect(converter.toString()).toBe('');
  });
});
