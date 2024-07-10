import AsyncStorage from "@react-native-async-storage/async-storage"
import { DiceRollResult } from "./interface"
import { LottoRollResult } from "./interface"

export type RollResult = DiceRollResult | LottoRollResult

export const saveLog = async (rollResult: RollResult) => {
  let logs: RollResult[] = []
  const logText = await AsyncStorage.getItem("logs")
  if (logText !== null) {
    logs = JSON.parse(logText)
  }
  logs.push(rollResult)
  return AsyncStorage.setItem("logs", JSON.stringify(logs))
}

export const getLogs = async (): Promise<RollResult[]> => {
  const logText = await AsyncStorage.getItem("logs")
  if (logText === null) {
    return []
  }
  return JSON.parse(logText) as RollResult[]
}

export const resetLogs = async () => {
  return AsyncStorage.removeItem("logs")
}
