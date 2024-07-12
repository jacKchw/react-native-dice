import { useState, useEffect, useMemo } from "react"
import { ImageBackground, Dimensions, StyleSheet, Image } from "react-native"
const WINDOW_WIDTH = Dimensions.get("window").width
const WINDOW_HEIGHT = Dimensions.get("window").height

const styles = StyleSheet.create({
  wallpaper: {
    position: "absolute",
    width: WINDOW_WIDTH,
    height: WINDOW_HEIGHT,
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

const images = [
  require("@/assets/images/defaul-wallpaper/act1-seq_1.png"),
  require("@/assets/images/defaul-wallpaper/act2-seq_1.png"),
  require("@/assets/images/defaul-wallpaper/act3-seq_1.png"),
]

export const Wallpaper = () => {
  // const [seq, setSeq] = useState<number>(0)
  const hour = new Date().getHours()
  const timePattern =
    hour >= 5 && hour < 12
      ? 0
      : hour >= 12 && hour < 17
      ? 1
      : hour >= 17 && hour < 21
      ? 2
      : 3

  const pattern = useMemo<number>(() => {
    return Math.floor(Math.random() * 3)
  }, [])

  // useEffect(() => {
  //   const interval = setInterval(() => setSeq(prev=>prev+1), 1000)
  //   return () => {
  //     clearInterval(interval)
  //   }
  // }, [])

  return (
    <>
      <ImageBackground
        source={backgrounds1[timePattern]}
        resizeMode="cover"
        style={styles.wallpaper}
      />
      <ImageBackground
        source={backgrounds2[timePattern]}
        resizeMode="cover"
        style={styles.wallpaper}
      />
      <ImageBackground
        source={images[pattern]}
        resizeMode="cover"
        style={styles.wallpaper}
      />
    </>
  )
}
