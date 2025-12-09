import Character from '../classes/Character'

describe('Character', () => {
  test('Valid name and type', async () => {
    const char = new Character('Daemon', 'Doom')
    expect(char.type).toBe('Daemon')
    expect(char.name).toBe('Doom')
    expect(char.health).toBe(100)
  })

  test('Valid hero stats', async () => {
    const char = new Character('Daemon', 'Doom')
    const correctStats = {
      baseAttack: 0,
      health: 100,
      level: 1,
      name: 'Doom',
      type: 'Daemon',
      _stoned: false,
    }

    expect(char).toEqual(correctStats)
  })
})
