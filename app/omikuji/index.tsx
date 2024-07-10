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
import { LottoOption, LottoRollResult } from "@/utils/interface"

const baseLottoOptions: LottoOption[] = [
  { name: "おみくじ", options: ["大凶", "凶", "小吉"] },
  { name: "Ice Cream", options: ["choco", "vanilla", "tiramisu"] },
]

const rollLotto = (dices: string[]): string => {
  return dices[Math.floor(Math.random() * dices.length)]
}

const getData = async (): Promise<LottoOption[]> => {
  const value = await AsyncStorage.getItem("lottoOptions")
  if (value == null) {
    await AsyncStorage.setItem("lottoOptions", JSON.stringify(baseLottoOptions))
    return baseLottoOptions
  } else {
    return JSON.parse(value)
  }
}

const setData = async (lottoOptions: LottoOption[]) => {
  return AsyncStorage.setItem("lottoOptions", JSON.stringify(lottoOptions))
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
  const [rolledLottoResult, setRolledLottoResult] = useState<LottoRollResult>()
  const [lottoOptions, setLottoOptions] = useState<LottoOption[]>([])
  const [deleteMode, setDeleteMode] = useState<boolean>(false)

  const handleRoll = (lottoOption: LottoOption) => {
    const result = rollLotto(lottoOption.options)
    const rolledLottoResult: LottoRollResult = {
      type: "lotto",
      timestamp: Date.now(),
      result: result,
      option: lottoOption,
    }
    setRolledLottoResult(rolledLottoResult)
    saveLog(rolledLottoResult)
  }

  useFocusEffect(
    useCallback(() => {
      getData().then((options) => {
        setLottoOptions(options)
      })
    }, [setLottoOptions])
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
              minHeight: 100,
              width: Dimensions.get("window").width - 50,
              backgroundColor: Colors[colorScheme].background,
              marginTop: 50,
              marginBottom: 10,
              padding: 10,
              overflow: "hidden",
            }}
          >
            {rolledLottoResult && (
              <>
                <View
                  style={{
                    width: Dimensions.get("window").width - 50,
                    flexDirection: "row",
                    flexWrap: "wrap",
                  }}
                >
                  <ThemedText type="defaultSemiBold">
                    {rolledLottoResult.option.name + ": "}
                  </ThemedText>
                  <ThemedText type="default">
                    {rolledLottoResult.option.options.join(" / ")}
                  </ThemedText>
                </View>
                <View
                  style={{
                    width: Dimensions.get("window").width - 50,
                    alignItems: "center",
                  }}
                >
                  <ThemedText type="subtitle">
                    {rolledLottoResult.result !== undefined &&
                      rolledLottoResult.result}
                  </ThemedText>
                </View>
              </>
            )}
            {!rolledLottoResult && (
              <View
                style={{
                  alignItems: "center",
                  justifyContent: "center",
                  height: 80,
                }}
              >
                <ThemedText type="subtitle">Omikuji</ThemedText>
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
                    color: Colors[colorScheme].text,
                  }}
                >
                  OK
                </Text>
              </Pressable>
            ) : (
              <>
                <Link href="omikuji/add">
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
            {lottoOptions.map((diceOption, index) => {
              return (
                <Pressable
                  onPress={() => {
                    if (deleteMode) {
                      const newList = lottoOptions.filter((_, prevIndex) => {
                        return prevIndex !== index
                      })
                      setData(newList).then(() => {
                        setLottoOptions(newList)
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
