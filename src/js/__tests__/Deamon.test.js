import Daemon from "../classes/Daemon";

describe('Daemon', () => {
  test('should have correct base properties', () => {
    const daemon = new Daemon('Doom');
    expect(daemon.name).toBe('Doom');
    expect(daemon.type).toBe('Daemon');
    expect(daemon.baseAttack).toBe(100);
  });

  test('attack without stoned at distance 1-5', () => {
    const daemon = new Daemon('Doom');
    expect(daemon.calculateAttack(1)).toBe(100);
    expect(daemon.calculateAttack(2)).toBe(90);
  });

  test('attack with stoned at distance 1-5', () => {
    const daemon = new Daemon('Doom');
    daemon.stoned = true;
    expect(daemon.calculateAttack(1)).toBe(100);
    expect(daemon.calculateAttack(2)).toBe(85);
  });

  test('stoned property should be boolean', () => {
    const daemon = new Daemon('Doom');
    daemon.stoned = true;
    expect(daemon.stoned).toBe(true);
    daemon.stoned = false;
    expect(daemon.stoned).toBe(false);
  });

  test('should throw error for invalid distance', () => {
    const daemon = new Daemon('Doom');
    expect(() => daemon.calculateAttack(0)).toThrow();
    expect(() => daemon.calculateAttack(6)).toThrow();
  });
});
