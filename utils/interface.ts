export interface DiceOption {
  name: string
  dices: Dice[]
  passScore?: PassScore
}

export type PassScoreType = "gt" | "lt"
export interface PassScore {
  type: PassScoreType
  score: number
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
  resultSum: number
  passFail?: boolean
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
