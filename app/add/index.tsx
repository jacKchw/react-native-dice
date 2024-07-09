import { useRef, useState } from "react"
import { AntDesign } from "@expo/vector-icons"
import { DiceOption, Dice } from ".."
import { Link, router } from "expo-router"
import {
  Button,
  Dimensions,
  ImageBackground,
  Pressable,
  Text,
  TextInput,
  View,
  StyleSheet,
} from "react-native"
import AsyncStorage from "@react-native-async-storage/async-storage"

const styles = StyleSheet.create({
  btn: {
    backgroundColor: "black",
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

interface DiceInput {
  num?: number
  side?: number
}

const addData = async (diceOption: DiceOption) => {
  let diceOptionsInput: DiceOption[] = []
  const diceOptionString = await AsyncStorage.getItem("diceOptions")
  if (diceOptionString !== null) {
    diceOptionsInput = JSON.parse(diceOptionString)
  }
  diceOptionsInput.push(diceOption)
  await AsyncStorage.setItem("diceOptions", JSON.stringify(diceOptionsInput))
}

export default function Index() {
  const [name, setName] = useState<string>()
  const [diceInputs, setDiceInputs] = useState<DiceInput[]>([
    { num: undefined, side: undefined },
  ])

  const handleAdd = () => {
    if (name == undefined || diceInputs.length == 0) return
    const diceInputResults: Dice[] = diceInputs.map((diceInput) => {
      return { num: diceInput.num || 1, side: diceInput.side || 6 }
    })
    addData({ name, dices: diceInputResults }).then(() => {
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
          }}
        >
          <TextInput
            style={{
              height: 50,
              marginTop: 50,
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
              style={styles.iconBtn}
              onPress={() => {
                setDiceInputs((prev) => {
                  return [...prev, { num: undefined, side: undefined }]
                })
              }}
            >
              <AntDesign name="plus" size={24} color="white" />
            </Pressable>
          </View>

          {diceInputs.map((diceSelection, index) => {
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
                  value={diceSelection.num?.toString()}
                  placeholder="Num. of Dice (1)"
                  keyboardType="numeric"
                  onChangeText={(inputText) => {
                    const inputNum: number = parseInt(inputText, 10)
                    if (isNaN(inputNum) && inputText !== "") return
                    let result: number | undefined
                    if (!isNaN(inputNum)) result = inputNum

                    setDiceInputs((prev) => {
                      return prev.map((selection, prevIndex) => {
                        if (prevIndex === index) {
                          return { ...selection, num: result }
                        } else {
                          return selection
                        }
                      })
                    })
                  }}
                ></TextInput>

                <TextInput
                  style={{
                    height: 50,
                    backgroundColor: "white",
                    flex: 1,
                    paddingLeft: 20,
                  }}
                  value={diceSelection.side?.toString()}
                  placeholder="Side of Dice (6)"
                  keyboardType="numeric"
                  onChangeText={(inputText) => {
                    const inputNum: number = parseInt(inputText, 10)
                    if (isNaN(inputNum) && inputText !== "") return
                    let result: number | undefined
                    if (!isNaN(inputNum)) result = inputNum

                    setDiceInputs((prev) => {
                      return prev.map((selection, prevIndex) => {
                        if (prevIndex === index) {
                          return { ...selection, side: result }
                        } else {
                          return selection
                        }
                      })
                    })
                  }}
                ></TextInput>
                <Pressable
                  style={styles.iconBtn}
                  onPress={() => {
                    const newList = diceInputs.filter((_, prevIndex) => {
                      return prevIndex !== index
                    })
                    setDiceInputs(newList)
                  }}
                >
                  <AntDesign name="delete" size={24} color="white" />
                </Pressable>
              </View>
            )
          })}

          <Pressable onPress={handleAdd} style={styles.btn}>
            <Text style={{ color: "white" }}>confirm</Text>
          </Pressable>
        </View>
      </ImageBackground>
    </View>
  )
}
