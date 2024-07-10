import { useState } from "react"
import { Colors } from "@/constants/Colors"
import { Ionicons } from "@expo/vector-icons"
import { AntDesign } from "@expo/vector-icons"
import { router } from "expo-router"
import {
  Dimensions,
  ImageBackground,
  Pressable,
  Text,
  TextInput,
  View,
  StyleSheet,
  StatusBar,
  useColorScheme,
} from "react-native"
import AsyncStorage from "@react-native-async-storage/async-storage"
import { LottoOption } from "."

const styles = StyleSheet.create({
  btn: {
    justifyContent: "center",
    alignItems: "center",
    height: 40,
    borderRadius: 40,
    paddingRight: 10,
    paddingLeft: 10,
  },
  iconBtn: {
    width: 40,
    height: 40,
    justifyContent: "center",
    alignItems: "center",
    borderRadius: 40,
  },
})

const addData = async (lottoOption: LottoOption) => {
  let lottoOptionsInput: LottoOption[] = []
  const lottoOptionString = await AsyncStorage.getItem("lottoOptions")
  if (lottoOptionString !== null) {
    lottoOptionsInput = JSON.parse(lottoOptionString)
  }
  lottoOptionsInput.push(lottoOption)
  await AsyncStorage.setItem("lottoOptions", JSON.stringify(lottoOptionsInput))
}

export default function Index() {
  const colorScheme = useColorScheme() ?? "light"
  const [name, setName] = useState<string>()
  const [diceInputs, setDiceInputs] = useState<string[]>([""])

  const handleAdd = () => {
    const filteredInput = diceInputs.filter((input) => input !== "")
    if (name == undefined || diceInputs.length == 0) return
    addData({ name, options: filteredInput }).then(() => {
      router.back()
    })
  }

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
            paddingTop: StatusBar.currentHeight,
          }}
        >
          {/* back button */}
          <View
            style={{
              width: Dimensions.get("window").width,
              paddingLeft: 25,
              paddingRight: 25,
            }}
          >
            <Pressable
              style={{
                flexDirection: "row",
                gap: 10,
                alignSelf: "flex-start",
              }}
              onPress={() => {
                router.back()
              }}
            >
              <Ionicons name="arrow-back" size={24} color="white" />
              <Text style={{ color: "white", fontSize: 20 }}>Back</Text>
            </Pressable>
          </View>
          <TextInput
            style={{
              height: 50,
              marginTop: 20,
              marginBottom: 5,
              paddingRight: 20,
              paddingLeft: 20,
              alignItems: "center",
              backgroundColor: "white",
              width: Dimensions.get("window").width - 50,
            }}
            onChangeText={setName}
            placeholder="Name"
          ></TextInput>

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
            <Pressable
              style={{
                ...styles.iconBtn,

                backgroundColor:
                  colorScheme === "dark"
                    ? Colors.dark.background
                    : Colors.light.background,
              }}
              onPress={() => {
                setDiceInputs((prev) => {
                  return [...prev, ""]
                })
              }}
            >
              <AntDesign
                name="plus"
                size={24}
                color={
                  colorScheme === "dark" ? Colors.dark.text : Colors.light.text
                }
              />
            </Pressable>
          </View>

          {diceInputs.map((diceInput, index) => {
            return (
              <View
                style={{
                  width: Dimensions.get("window").width - 50,
                  alignItems: "center",
                  flexDirection: "row",
                  marginBottom: 5,
                  gap: 10,
                }}
                key={index}
              >
                <TextInput
                  style={{
                    height: 50,
                    backgroundColor: "white",
                    flex: 1,
                    paddingLeft: 20,
                  }}
                  placeholder="Option"
                  onChangeText={(inputText) => {
                    setDiceInputs((prev) => {
                      return prev.map((selection, prevIndex) => {
                        if (prevIndex === index) {
                          return inputText
                        } else {
                          return selection
                        }
                      })
                    })
                  }}
                ></TextInput>
                <Pressable
                  style={{
                    ...styles.iconBtn,
                    backgroundColor:
                      colorScheme === "dark"
                        ? Colors.dark.background
                        : Colors.light.background,
                  }}
                  onPress={() => {
                    const newList = diceInputs.filter((_, prevIndex) => {
                      return prevIndex !== index
                    })
                    setDiceInputs(newList)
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
              </View>
            )
          })}

          <View
            style={{
              alignItems: "flex-start",
              width: Dimensions.get("window").width - 50,
              marginTop: 10,
            }}
          >
            <Pressable
              onPress={handleAdd}
              style={{
                ...styles.btn,
                backgroundColor:
                  colorScheme === "dark"
                    ? Colors.dark.background
                    : Colors.light.background,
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
                Confirm
              </Text>
            </Pressable>
          </View>
        </View>
      </ImageBackground>
    </View>
  )
}
