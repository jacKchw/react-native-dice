import { useCallback, useState } from "react"
import { AntDesign } from "@expo/vector-icons"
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
import { useFocusEffect } from "expo-router"

import { getLogs, resetLogs, RollResult } from "@/utils/logs"
import { DiceRollResult, LottoRollResult } from "@/utils/interface"

export default function Index() {
  const colorScheme = useColorScheme() ?? "light"
  const [logs, setRecords] = useState<RollResult[]>([])

  const styles = StyleSheet.create({
    iconBtn: {
      width: 40,
      height: 40,
      justifyContent: "center",
      alignItems: "center",
      borderRadius: 40,
    },

    boldText: {
      color: Colors[colorScheme].text,
      fontWeight: "bold",
    },
    text: {
      color: Colors[colorScheme].text,
    },
  })

  useFocusEffect(
    useCallback(() => {
      getLogs().then((savedLog) => {
        setRecords(savedLog)
      })
    }, [setRecords])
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
            flex: 1,
          }}
        >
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
            <Pressable
              onPress={() => {
                setRecords([])
                resetLogs()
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
          </View>
          {/* dice options list */}
          <ScrollView
            style={{
              width: Dimensions.get("window").width,
              backgroundColor: Colors[colorScheme].background,
              padding: 50,
            }}
          >
            {logs.map((record, index) => {
              let detail: string = ""
              let result: string = ""
              let passFail
              if (record.type === "dice") {
                record as DiceRollResult
                detail = record.result
                  .map((rollResultPerDice) => {
                    return (
                      rollResultPerDice.result +
                      "(" +
                      rollResultPerDice.side +
                      ")"
                    )
                  })
                  .join(" + ")

                if (record.option.passScore?.type === "gt") {
                  detail = detail + ">" + record.option.passScore.score
                } else if (record.option.passScore?.type === "lt") {
                  detail = detail + "<" + record.option.passScore.score
                }
                detail = detail + " => "
                passFail = record.passFail

                result = record.resultSum.toString()
              } else if (record.type === "lotto") {
                record as LottoRollResult
                detail = record.option.options.join(" / ") + " => "
                result = record.result
              }
              return (
                <View
                  key={index}
                  style={{
                    width: Dimensions.get("window").width - 50,
                    marginBottom: logs.length - 1 === index ? 100 : 20,
                    paddingRight: 50,
                  }}
                >
                  <Text style={styles.boldText}>
                    {record.option.name + ": "}
                  </Text>
                  <Text style={styles.text}>
                    {new Date(record.timestamp).toLocaleDateString()}
                  </Text>
                  <Text style={styles.text}>{detail}</Text>
                  <Text
                    style={{
                      fontWeight: "bold",
                      color:
                        passFail === undefined
                          ? Colors[colorScheme].text
                          : passFail
                          ? "green"
                          : "red",
                    }}
                  >
                    {result}
                  </Text>
                </View>
              )
            })}
          </ScrollView>
        </SafeAreaView>
      </ImageBackground>
    </View>
  )
}
