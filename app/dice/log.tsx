import { useCallback, useState } from "react"
import { Ionicons } from "@expo/vector-icons"
import { router } from "expo-router"
import {
  Pressable,
  StatusBar,
  ScrollView,
  SafeAreaView,
  Dimensions,
  ImageBackground,
  StyleSheet,
  Text,
  View,
  useColorScheme,
} from "react-native"
import { Colors } from "@/constants/Colors"
import { Link, useFocusEffect } from "expo-router"
import { ThemedText } from "@/components/ThemedText"

import AsyncStorage from "@react-native-async-storage/async-storage"
import { RollResult, RollResultPerDice } from "."

const getLog = async (): Promise<RollResult[]> => {
  const logText = await AsyncStorage.getItem("diceLogs")
  if (logText === null) {
    return []
  }
  return JSON.parse(logText) as RollResult[]
}

const rollResultSum = (results: RollResultPerDice[]): number => {
  return results.reduce((prev, curr) => prev + curr.result, 0)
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
  const [logs, setLogs] = useState<RollResult[]>([])

  useFocusEffect(
    useCallback(() => {
      getLog().then((savedLog) => {
        setLogs(savedLog)
      })
    }, [setLogs])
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
            marginTop: StatusBar.currentHeight,
            width: Dimensions.get("window").width,
            alignItems: "center",
            flex: 1,
          }}
        >
          {/* back button */}
          <View
            style={{
              width: Dimensions.get("window").width,
              paddingLeft: 25,
              paddingRight: 25,
              marginBottom: 25,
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
          {/* dice options list */}
          <ScrollView
            style={{
              width: Dimensions.get("window").width,
              backgroundColor: Colors[colorScheme].background,
              padding: 50,
            }}
          >
            {logs.map((log, index) => {
              return (
                <Text
                  style={{
                    color:
                      colorScheme === "dark"
                        ? Colors.dark.text
                        : Colors.light.text,
                    marginBottom: 10,
                  }}
                >
                  <View
                    style={{
                      width: Dimensions.get("window").width - 50,
                      flexDirection: "row",
                    }}
                  >
                    <ThemedText type="defaultSemiBold">
                      {log.diceOption.name + ": "}
                    </ThemedText>
                    <ThemedText type="default">
                      {log.result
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
                    <ThemedText type="defaultSemiBold">
                      {"=> " + rollResultSum(log.result)}
                    </ThemedText>
                  </View>
                </Text>
              )
            })}
          </ScrollView>
        </SafeAreaView>
      </ImageBackground>
    </View>
  )
}
