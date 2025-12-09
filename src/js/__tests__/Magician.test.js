import Magician from '../classes/Magician.js';

describe('Magician', () => {
  test('should have correct base properties', () => {
    const magician = new Magician('Merlin');
    expect(magician.name).toBe('Merlin');
    expect(magician.type).toBe('Magician');
    expect(magician.baseAttack).toBe(100);
  });

  test('attack without stoned at distance 1-5', () => {
    const magician = new Magician('Merlin');
    expect(magician.calculateAttack(1)).toBe(100);
    expect(magician.calculateAttack(2)).toBe(90);
    expect(magician.calculateAttack(3)).toBe(80);
    expect(magician.calculateAttack(4)).toBe(70);
    expect(magician.calculateAttack(5)).toBe(60);
  });

  test('attack with stoned at distance 1-5', () => {
    const magician = new Magician('Merlin');
    magician.stoned = true;

    expect(magician.calculateAttack(1)).toBe(100); // log2(1) = 0 → 100 - 0 = 100
    expect(magician.calculateAttack(2)).toBe(85); // 90 - 5 = 85
    expect(magician.calculateAttack(3)).toBe(72); // 80 - Math.log2(3)*5 ≈ 80 - 7.92 = 72.08 → 72
    expect(magician.calculateAttack(4)).toBe(60); // 70 - Math.log2(4)*5 = 70 - 10 = 60
    expect(magician.calculateAttack(5)).toBe(48); // 60 - Math.log2(5)*5 ≈ 60 - 11.61 = 48.39 → 48
  });

  test('stoned property should be boolean', () => {
    const magician = new Magician('Merlin');
    magician.stoned = true;
    expect(magician.stoned).toBe(true);
    magician.stoned = false;
    expect(magician.stoned).toBe(false);
  });

  test('should throw error for invalid distance', () => {
    const magician = new Magician('Merlin');
    expect(() => magician.calculateAttack(0)).toThrow();
    expect(() => magician.calculateAttack(6)).toThrow();
  });
});
