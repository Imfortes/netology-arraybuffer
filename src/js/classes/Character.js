export default class Character {
  constructor (type, name, baseAttack = 0) {
    this.type = type
    this.name = name
    this.baseAttack = baseAttack
    this._stoned = false
    this.health = 100
    this.level = 1
  }

  set stoned(val) {
    this._stoned = val
  }

  get stoned() {
    return this._stoned
  }

  get attack() {
    return this.calculateAttack(1)
  }

  calculateAttack(distance) {
    if (distance < 1 || distance > 5) {
      throw new Error('Дистация должна быть не меньше 1 и не больше 5')
    }

    let calculateAttackDistance = 1 - (distance - 1) * 0.1
    let resultAttack = this.baseAttack * calculateAttackDistance

    if (this._stoned) {
      resultAttack = resultAttack - Math.log2(distance) * 5
    }

    return Math.round(resultAttack)
  }
}
