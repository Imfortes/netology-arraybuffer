export default class ArrayBufferConverter {
  constructor() {
    this.buffer = null;
  }

  load(buffer) {
    if (!(buffer instanceof ArrayBuffer)) {
      throw new Error('Должен быть ArrayBuffer');
    }
    this.buffer = buffer;
  }

  toString() {
    if (!this.buffer) {
      throw new Error('Пусто. Сначала вызвать load()');
    }

    const uint16Array = new Uint16Array(this.buffer);
    let str = '';
    for (let i = 0; i < uint16Array.length; i++) {
      str += String.fromCharCode(uint16Array[i]);
    }
    return str;
  }
}
