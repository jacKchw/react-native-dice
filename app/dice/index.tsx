import { useCallback, useState } from "react"
import { AntDesign } from "@expo/vector-icons"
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
import { saveLog } from "@/utils/logs"
import {
  DiceOption,
  Dice,
  RollResultPerDice,
  DiceRollResult,
} from "@/utils/interface"
import { sum } from "@/utils/sum"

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
  const [rolledDiceResult, setRolledDiceResult] = useState<DiceRollResult>()
  const [diceOptions, setDiceOptions] = useState<DiceOption[]>([])
  const [deleteMode, setDeleteMode] = useState<boolean>(false)

  const handleRoll = (diceOption: DiceOption) => {
    const resultPerDice = rollDice(diceOption.dices)
    if (resultPerDice.length == 0) return
    const result: DiceRollResult = {
      type: "dice",
      timestamp: Date.now(),
      option: diceOption,
      result: resultPerDice,
      resultSum: sum(resultPerDice.map((value) => value.result)),
    }
    if (diceOption.passScore?.type === "gt") {
      result.passFail = result.resultSum > diceOption.passScore.score
    } else if (diceOption.passScore?.type === "lt") {
      result.passFail = result.resultSum < diceOption.passScore.score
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
        source={require("@/assets/images/defaul-wallpaper/bg_morning.png")}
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
              width: Dimensions.get("window").width - 50,
              minHeight: 100,
              overflow: "hidden",
              backgroundColor: Colors[colorScheme].background,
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
                    flexWrap: "wrap",
                  }}
                >
                  <ThemedText type="defaultSemiBold">
                    {rolledDiceResult.option.name + ": "}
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
                      .join(" + ") +
                      (rolledDiceResult.option.passScore?.type === "gt"
                        ? " > " + rolledDiceResult.option.passScore?.score
                        : rolledDiceResult.option.passScore?.type === "lt"
                        ? " < " + rolledDiceResult.option.passScore.score
                        : "")}
                  </ThemedText>
                </View>
                <View
                  style={{
                    width: Dimensions.get("window").width - 50,
                    alignItems: "center",
                  }}
                >
                  <Text
                    style={{
                      fontWeight: "bold",
                      fontSize: 30,
                      color:
                        rolledDiceResult.passFail === undefined
                          ? Colors[colorScheme].text
                          : rolledDiceResult.passFail
                          ? "green"
                          : "red",
                    }}
                  >
                    {rolledDiceResult.resultSum !== undefined &&
                      rolledDiceResult.resultSum}
                  </Text>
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
            {deleteMode ? (
              <Pressable
                onPress={() => {
                  setDeleteMode(false)
                }}
                style={{
                  backgroundColor: Colors[colorScheme].background,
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
                      backgroundColor: Colors[colorScheme].background,
                    }}
                  >
                    <AntDesign
                      name="plus"
                      size={24}
                      color={Colors[colorScheme].text}
                    />
                  </View>
                </Link>
                <Pressable
                  onPress={() => {
                    setDeleteMode(true)
                  }}
                  style={{
                    ...styles.iconBtn,
                    backgroundColor: Colors[colorScheme].background,
                  }}
                >
                  <AntDesign
                    name="delete"
                    size={24}
                    color={Colors[colorScheme].text}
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
