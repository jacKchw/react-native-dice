import { useRef, useState } from "react"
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
})

interface DiceOption {
  name: string
  dices: number[]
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
  const [dice, setDice] = useState<number>()

  const handleAdd = () => {
    if (name == undefined || dice == undefined) return
    addData({ name, dices: [dice] }).then(() => {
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
              marginTop: 100,
              marginBottom: 5,
              padding: 10,
              paddingRight: 50,
              paddingLeft: 50,
              backgroundColor: "white",
              width: Dimensions.get("window").width - 50,
            }}
            onChangeText={setName}
            placeholder="Name"
          ></TextInput>

          <TextInput
            style={{
              marginTop: 100,
              marginBottom: 5,
              padding: 10,
              paddingRight: 50,
              paddingLeft: 50,
              backgroundColor: "white",
              width: Dimensions.get("window").width - 50,
            }}
            placeholder="Dice Number"
            keyboardType="numeric"
            onChangeText={(text) => {
              const result: number = parseInt(text, 10)
              if (!isNaN(result)) setDice(result)
            }}
          ></TextInput>

          <Pressable onPress={handleAdd} style={styles.btn}>
            <Text style={{ color: "white" }}>confirm</Text>
          </Pressable>
        </View>
      </ImageBackground>
    </View>
  )
}
