export interface DiceOption {
  name: string
  dices: Dice[]
}

export interface Dice {
  num: number
  side: number
}

export interface DiceRollResult {
  type: "dice"
  timestamp: number
  option: DiceOption
  result: RollResultPerDice[]
}

export interface RollResultPerDice {
  side: number
  result: number
}

export interface LottoOption {
  name: string
  options: string[]
}

export interface LottoRollResult {
  type: "lotto"
  timestamp: number
  option: LottoOption
  result: string
}
