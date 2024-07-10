import { useCallback, useState } from "react"
import { AntDesign } from "@expo/vector-icons"
import { Entypo } from "@expo/vector-icons"
import {
  ScrollView,
  SafeAreaView,
  Dimensions,
  ImageBackground,
  Pressable,
  StyleSheet,
  Text,
  View,
  useColorScheme,
} from "react-native"
import { Colors } from "@/constants/Colors"
import { Link, useFocusEffect } from "expo-router"
import { ThemedText } from "@/components/ThemedText"

import AsyncStorage from "@react-native-async-storage/async-storage"

export interface DiceOption {
  name: string
  dices: Dice[]
}

export interface Dice {
  num: number
  side: number
}

export interface RollResult {
  diceOption: DiceOption
  result: RollResultPerDice[]
}

export interface RollResultPerDice {
  side: number
  result: number
}

const baseDiceOptions: DiceOption[] = [
  { name: "1d6", dices: [{ num: 1, side: 6 }] },
  { name: "1d20", dices: [{ num: 1, side: 20 }] },
  { name: "2d6", dices: [{ num: 2, side: 6 }] },
]

const rollDice = (dices: Dice[]): RollResultPerDice[] => {
  let diceNumbers: number[] = []
  for (const dice of dices) {
    diceNumbers = [
      ...diceNumbers,
      ...Array.from({ length: dice.num }, () => dice.side),
    ]
  }
  return diceNumbers.map((diceValue) => ({
    result: Math.floor(Math.random() * diceValue) + 1,
    side: diceValue,
  }))
}
const rollResultSum = (results: RollResultPerDice[]): number => {
  return results.reduce((prev, curr) => prev + curr.result, 0)
}

const getData = async (): Promise<DiceOption[]> => {
  const value = await AsyncStorage.getItem("diceOptions")
  if (value == null) {
    await AsyncStorage.setItem("diceOptions", JSON.stringify(baseDiceOptions))
    return baseDiceOptions
  } else {
    return JSON.parse(value)
  }
}

const setData = async (diceOptions: DiceOption[]) => {
  return AsyncStorage.setItem("diceOptions", JSON.stringify(diceOptions))
}

const saveLog = async (rollResult: RollResult) => {
  let logs: RollResult[] = []
  const logText = await AsyncStorage.getItem("diceLogs")
  if (logText !== null) {
    logs = JSON.parse(logText)
  }
  logs.push(rollResult)
  return AsyncStorage.setItem("diceLogs", JSON.stringify(logs))
}

const styles = StyleSheet.create({
  btn: {
    height: 50,
    width: Dimensions.get("window").width - 50,
    justifyContent: "center",
    marginBottom: 5,
    paddingLeft: 50,
    paddingRight: 50,
    padding: 10,
    alignSelf: "center",
  },
  iconBtn: {
    width: 40,
    height: 40,
    justifyContent: "center",
    alignItems: "center",
    borderRadius: 40,
  },
})

export default function Index() {
  const colorScheme = useColorScheme() ?? "light"
  const [rolledDiceResult, setRolledDiceResult] = useState<RollResult>()
  const [diceOptions, setDiceOptions] = useState<DiceOption[]>([])
  const [deleteMode, setDeleteMode] = useState<boolean>(false)

  const handleRoll = (diceOption: DiceOption) => {
    const resultPerDice = rollDice(diceOption.dices)
    const result = {
      result: resultPerDice,
      diceOption,
    }
    setRolledDiceResult(result)
    saveLog(result)
  }

  useFocusEffect(
    useCallback(() => {
      getData().then((options) => {
        setDiceOptions(options)
      })
    }, [setDiceOptions])
  )

  return (
    <View
      style={{
        flex: 1,
      }}
    >
      <ImageBackground
        source={require("@/assets/images/wallpaper.jpg")}
        resizeMode="cover"
        style={{
          flex: 1,
        }}
      >
        <SafeAreaView
          style={{
            width: Dimensions.get("window").width,
            height: Dimensions.get("window").height,
            alignItems: "center",
            flex: 1,
          }}
        >
          {/* result display */}
          <View
            style={{
              height: 100,
              width: Dimensions.get("window").width - 50,
              overflow: "hidden",
              backgroundColor:
                colorScheme === "dark"
                  ? Colors.dark.background
                  : Colors.light.background,
              marginTop: 50,
              marginBottom: 10,
              padding: 10,
            }}
          >
            {rolledDiceResult && (
              <>
                <View
                  style={{
                    width: Dimensions.get("window").width - 50,
                    flexDirection: "row",
                  }}
                >
                  <ThemedText type="defaultSemiBold">
                    {rolledDiceResult.diceOption.name + ": "}
                  </ThemedText>
                  <ThemedText type="default">
                    {rolledDiceResult.result
                      .map((rollResultPerDice) => {
                        return (
                          rollResultPerDice.result +
                          "(" +
                          rollResultPerDice.side +
                          ")"
                        )
                      })
                      .join(" + ")}
                  </ThemedText>
                </View>
                <View
                  style={{
                    width: Dimensions.get("window").width - 50,
                    alignItems: "center",
                  }}
                >
                  <ThemedText type="subtitle">
                    {rolledDiceResult.result !== undefined &&
                      rollResultSum(rolledDiceResult.result)}
                  </ThemedText>
                </View>
              </>
            )}
            {!rolledDiceResult && (
              <View
                style={{
                  alignItems: "center",
                  justifyContent: "center",
                  height: 80,
                }}
              >
                <ThemedText type="subtitle">Roll a dice</ThemedText>
              </View>
            )}
          </View>

          {/* function button */}
          <View
            style={{
              height: 40,
              display: "flex",
              width: Dimensions.get("window").width - 50,
              justifyContent: "flex-end",
              alignItems: "flex-end",
              gap: 5,
              flexDirection: "row",
              marginBottom: 5,
            }}
          >
            <Link href="dice/log">
              <View
                style={{
                  ...styles.iconBtn,
                  backgroundColor:
                    colorScheme === "dark"
                      ? Colors.dark.background
                      : Colors.light.background,
                }}
              >
                <Entypo
                  name="text-document"
                  size={24}
                  color={
                    colorScheme === "dark"
                      ? Colors.dark.text
                      : Colors.light.text
                  }
                />
              </View>
            </Link>
            {deleteMode ? (
              <Pressable
                onPress={() => {
                  setDeleteMode(false)
                }}
                style={{
                  backgroundColor:
                    colorScheme === "dark"
                      ? Colors.dark.background
                      : Colors.light.background,
                  height: 40,
                  justifyContent: "center",
                  alignItems: "center",
                  borderRadius: 40,
                  paddingRight: 10,
                  paddingLeft: 10,
                }}
              >
                <Text
                  style={{
                    color:
                      colorScheme === "dark"
                        ? Colors.dark.text
                        : Colors.light.text,
                  }}
                >
                  OK
                </Text>
              </Pressable>
            ) : (
              <>
                <Link href="dice/add">
                  <View
                    style={{
                      ...styles.iconBtn,
                      backgroundColor:
                        colorScheme === "dark"
                          ? Colors.dark.background
                          : Colors.light.background,
                    }}
                  >
                    <AntDesign
                      name="plus"
                      size={24}
                      color={
                        colorScheme === "dark"
                          ? Colors.dark.text
                          : Colors.light.text
                      }
                    />
                  </View>
                </Link>
                <Pressable
                  onPress={() => {
                    setDeleteMode(true)
                  }}
                  style={{
                    ...styles.iconBtn,
                    backgroundColor:
                      colorScheme === "dark"
                        ? Colors.dark.background
                        : Colors.light.background,
                  }}
                >
                  <AntDesign
                    name="delete"
                    size={24}
                    color={
                      colorScheme === "dark"
                        ? Colors.dark.text
                        : Colors.light.text
                    }
                  />
                </Pressable>
              </>
            )}
          </View>

          {/* dice options list */}
          <ScrollView
            style={{
              width: Dimensions.get("window").width,
            }}
          >
            {diceOptions.map((diceOption, index) => {
              return (
                <Pressable
                  onPress={() => {
                    if (deleteMode) {
                      const newList = diceOptions.filter((_, prevIndex) => {
                        return prevIndex !== index
                      })
                      setData(newList).then(() => {
                        setDiceOptions(newList)
                      })
                      return
                    }
                    handleRoll(diceOption)
                  }}
                  key={index}
                  style={{
                    ...styles.btn,
                    backgroundColor: deleteMode
                      ? "#bf0202"
                      : colorScheme === "dark"
                      ? Colors.dark.background
                      : Colors.light.background,
                  }}
                >
                  <Text
                    style={{
                      color:
                        colorScheme === "dark" || deleteMode
                          ? Colors.dark.text
                          : Colors.light.text,
                    }}
                  >
                    {diceOption.name}
                  </Text>
                </Pressable>
              )
            })}
          </ScrollView>
        </SafeAreaView>
      </ImageBackground>
    </View>
  )
}
