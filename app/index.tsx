import { useCallback, useEffect, useState } from "react"
import { AntDesign } from "@expo/vector-icons"
import {
  Dimensions,
  Image,
  ImageBackground,
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native"
import { Link, useFocusEffect } from "expo-router"
import { ThemedText } from "@/components/ThemedText"

import AsyncStorage from "@react-native-async-storage/async-storage"

interface DiceOption {
  name: string
  dices: number[]
}

const baseDiceOptions: DiceOption[] = [
  { name: "1d6", dices: [6] },
  { name: "1d20", dices: [20] },
  { name: "2d6", dices: [6, 6] },
]

const rollDice = (dices: number[]): number[] => {
  return dices.map((diceValue) => Math.floor(Math.random() * diceValue) + 1)
}
const sum = (values: number[]): number => {
  return values.reduce((prev, curr) => prev + curr, 0)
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
    width: Dimensions.get("window").width - 50,
    justifyContent: "center",
    marginBottom: 5,
    paddingLeft: 50,
    paddingRight: 50,
    padding: 10,
  },
  iconBtn: {
    backgroundColor: "black",
    width: 40,
    height: 40,
    justifyContent: "center",
    alignItems: "center",
    borderRadius: 40,
  },
})

export default function Index() {
  const [result, setResult] = useState<string>("Roll a dice")
  const [diceOptions, setDiceOptions] = useState<DiceOption[]>([])
  const [deleteMode, setDeleteMode] = useState<boolean>(false)

  const handleRoll = (dices: number[]) => {
    const result = rollDice(dices)
    let display: string = result.join("+")
    if (dices.length > 1) {
      const resultSum = sum(result)
      display = display + " = " + resultSum.toString()
    }
    setResult(display)
  }

  useFocusEffect(
    useCallback(() => {
      console.log("test1")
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
        <View
          style={{
            alignItems: "center",
            width: Dimensions.get("window").width,
            height: Dimensions.get("window").height,
          }}
        >
          <View
            style={{
              height: 100,
              justifyContent: "center",
              alignItems: "center",
              width: Dimensions.get("window").width - 50,
              backgroundColor: "white",
              marginBottom: 50,
              marginTop: 50,
            }}
          >
            <ThemedText type="subtitle">{result}</ThemedText>
          </View>
          <View
            style={{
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
                  backgroundColor: "black",
                  height: 40,
                  justifyContent: "center",
                  alignItems: "center",
                  borderRadius: 40,
                  paddingRight: 10,
                  paddingLeft: 10,
                }}
              >
                <Text style={{ color: "white" }}>Confirm</Text>
              </Pressable>
            ) : (
              <>
                <Link href="/add">
                  <View style={styles.iconBtn}>
                    <AntDesign name="plus" size={24} color="white" />
                  </View>
                </Link>
                <Pressable
                  onPress={() => {
                    setDeleteMode(true)
                  }}
                  style={styles.iconBtn}
                >
                  <AntDesign name="delete" size={24} color="white" />
                </Pressable>
              </>
            )}
          </View>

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
                  handleRoll(diceOption.dices)
                }}
                key={index}
                style={{
                  ...styles.btn,
                  backgroundColor: deleteMode ? "#bf0202" : "black",
                }}
              >
                <Text style={{ color: "white" }}>{diceOption.name}</Text>
              </Pressable>
            )
          })}
        </View>
      </ImageBackground>
    </View>
  )
}
