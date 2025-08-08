import {
  useMemo,
  useState,
  useEffect,
  FC,
  ReactNode,
  createContext,
  useContext,
  Dispatch,
  SetStateAction,
} from "react"
import {
  ImageBackground,
  ImageSourcePropType,
  Dimensions,
  StyleSheet,
  View,
} from "react-native"

import RNFS from "react-native-fs"
import AsyncStorage from "@react-native-async-storage/async-storage"

const styles = StyleSheet.create({
  wallpaper: {
    position: "absolute",
    width: Dimensions.get("window").width,
    height: Dimensions.get("window").height,
  },
})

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

const convertHourToTimePattern = (hour: number): number => {
  const pattern =
    hour >= 5 && hour < 12
      ? 0
      : hour >= 12 && hour < 17
      ? 1
      : hour >= 17 && hour < 21
      ? 2
      : 3
  return pattern
}

const getImageSource = async (
  imageName: string
): Promise<ImageSourcePropType | void> => {
  const imagePath = await AsyncStorage.getItem(imageName)
  if (imagePath === null) return

  const isExist = await RNFS.exists(imagePath)
  if (isExist) {
    return { uri: "file://" + imagePath }
  }
}

interface WallPaperContext {
  backgroundImages: ImageSourcePropType[]
  fvImages: ImageSourcePropType[]
  updateTimePattern: () => void
  setBackgroundImages: Dispatch<SetStateAction<ImageSourcePropType[]>>
  setFvImages: Dispatch<SetStateAction<ImageSourcePropType[]>>
}

const wallPaperContext = createContext<WallPaperContext>({
  backgroundImages: [],
  fvImages: [],
  updateTimePattern: () => null,
  setBackgroundImages: () => null,
  setFvImages: () => null,
})
export const useWallPaper = () => {
  return useContext(wallPaperContext)
}

export const WallPaperProvider: FC<{ children: ReactNode }> = ({
  children,
}) => {
  console.log("render")
  const [timePattern, setTimePattern] = useState(() => {
    const hour = new Date().getHours()
    return convertHourToTimePattern(hour)
  })

  const updateTimePattern = (): void => {
    const hour = new Date().getHours()
    const pattern = convertHourToTimePattern(hour)
    setTimePattern(pattern)
  }
  const [backgroundImages, setBackgroundImages] = useState<
    ImageSourcePropType[]
  >([
    require("@/assets/images/defaul-wallpaper/bg_morning.jpg"),
    require("@/assets/images/defaul-wallpaper/bg_afternoon.jpg"),
    require("@/assets/images/defaul-wallpaper/bg_dusk.jpg"),
    require("@/assets/images/defaul-wallpaper/bg_night.jpg"),
  ])

  const [fvImages, setFvImages] = useState<ImageSourcePropType[]>([
    require("@/assets/images/defaul-wallpaper/fv_morning.png"),
    require("@/assets/images/defaul-wallpaper/fv_afternoon.png"),
    require("@/assets/images/defaul-wallpaper/fv_dusk.png"),
    require("@/assets/images/defaul-wallpaper/fv_night.png"),
  ])

  // update images
  useEffect(() => {
    for (let index = 0; index < timeNames.length; index++) {
      getImageSource("bg_" + timeNames[index]).then((image) => {
        if (!image) return
        setBackgroundImages((prev) => {
          const newBgs = [...prev]
          newBgs[index] = image
          return newBgs
        })
      })

      getImageSource("fv_" + timeNames[index]).then((image) => {
        if (!image) return
        setFvImages((prev) => {
          const newBgs = [...prev]
          newBgs[index] = image
          return newBgs
        })
      })
    }
  }, [])

  useEffect(() => {
    console.log(backgroundImages)
  }, [backgroundImages])

  return (
    <View
      style={{
        flex: 1,
      }}
    >
      <ImageBackground
        source={backgroundImages[timePattern]}
        resizeMode="cover"
        style={styles.wallpaper}
      />
      <ImageBackground
        source={fvImages[timePattern]}
        resizeMode="cover"
        style={styles.wallpaper}
      />
      <wallPaperContext.Provider
        value={{
          backgroundImages,
          fvImages,
          updateTimePattern,
          setBackgroundImages,
          setFvImages,
        }}
      >
        {children}
      </wallPaperContext.Provider>
    </View>
  )
}
