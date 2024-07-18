import AsyncStorage from "@react-native-async-storage/async-storage"
import { useState, useEffect, useMemo } from "react"
import {
  ImageBackground,
  Dimensions,
  StyleSheet,
  ImageSourcePropType,
} from "react-native"
import RNFS from "react-native-fs"

const styles = StyleSheet.create({
  wallpaper: {
    position: "absolute",
    width: Dimensions.get("window").width,
    height: Dimensions.get("window").height,
  },
})

const backgrounds1 = [
  require("@/assets/images/defaul-wallpaper/bg_morning.jpg"),
  require("@/assets/images/defaul-wallpaper/bg_afternoon.jpg"),
  require("@/assets/images/defaul-wallpaper/bg_dusk.jpg"),
  require("@/assets/images/defaul-wallpaper/bg_night.jpg"),
]

const backgrounds2 = [
  require("@/assets/images/defaul-wallpaper/fv_morning.png"),
  require("@/assets/images/defaul-wallpaper/fv_afternoon.png"),
  require("@/assets/images/defaul-wallpaper/fv_dusk.png"),
  require("@/assets/images/defaul-wallpaper/fv_night.png"),
]

const acts = [
  [
    require("@/assets/images/defaul-wallpaper/act1-seq_1.png"),
    require("@/assets/images/defaul-wallpaper/act1-seq_2.png"),
  ],
  [
    require("@/assets/images/defaul-wallpaper/act2-seq_1.png"),
    require("@/assets/images/defaul-wallpaper/act2-seq_2.png"),
  ],
  [
    require("@/assets/images/defaul-wallpaper/act3-seq_1.png"),
    require("@/assets/images/defaul-wallpaper/act3-seq_2.png"),
  ],
]

const timeNames = ["morning", "afternoon", "dusk", "ngiht"]

const Act = () => {
  const actIndex = useMemo<any>(() => Math.floor(Math.random() * 3), [])
  const [seq, setSeq] = useState<number>(0)
  useEffect(() => {
    const interval = setInterval(() => {
      setSeq((prev) => prev + 1)
    }, 1000)
    return () => {
      clearInterval(interval)
    }
  }, [])
  return (
    <ImageBackground
      source={acts[actIndex][seq % 2]}
      resizeMode="cover"
      style={styles.wallpaper}
    />
  )
}

export const Wallpaper = () => {
  const timePattern = useMemo(() => {
    const hour = new Date().getHours()
    const pattern =
      hour >= 5 && hour < 12
        ? 0
        : hour >= 12 && hour < 17
        ? 1
        : hour >= 17 && hour < 21
        ? 2
        : 3
    return pattern
  }, [])
  const [backgroundImage, setBackgroundImage] = useState<ImageSourcePropType>(
    backgrounds1[timePattern]
  )

  const [fvImage, setFvImage] = useState<ImageSourcePropType>(
    backgrounds2[timePattern]
  )

  useEffect(() => {
    AsyncStorage.getItem("bg_" + timeNames[timePattern]).then(
      async (imagePath) => {
        if (imagePath === null) return

        const isExist = await RNFS.exists(imagePath)
        if (isExist) {
          setBackgroundImage({ uri: "file://" + imagePath })
        }
      }
    )

    AsyncStorage.getItem("fv_" + timeNames[timePattern]).then(
      async (imagePath) => {
        if (imagePath === null) return

        const isExist = await RNFS.exists(imagePath)
        if (isExist) {
          setFvImage({ uri: "file://" + imagePath })
        }
      }
    )
  }, [timePattern])

  return (
    <>
      <ImageBackground
        source={backgroundImage}
        resizeMode="cover"
        style={styles.wallpaper}
      />
      <ImageBackground
        source={fvImage}
        resizeMode="cover"
        style={styles.wallpaper}
      />
      <Act />
    </>
  )
}
