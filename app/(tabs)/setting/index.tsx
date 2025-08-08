import ImagePicker, {
  Image as PickerImage,
} from "react-native-image-crop-picker"
import { Fragment, useState } from "react"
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
  StatusBar,
  Image,
} from "react-native"
import { Colors } from "@/constants/Colors"

import RNFS from "react-native-fs"
import path from "path"
import AsyncStorage from "@react-native-async-storage/async-storage"
import { useWallPaper } from "@/components/WallPaperProvider"

const styles = StyleSheet.create({
  btn: {
    height: 50,
    width: "100%",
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

const timeNames = ["morning", "afternoon", "dusk", "ngiht"]
type ImageType = "bg" | "fv"

export default function Index() {
  const colorScheme = useColorScheme() ?? "light"
  const wallpaper = useWallPaper()

  const saveImage = async (
    imageType: ImageType,
    index: number,
    imagePath: string
  ) => {
    const fileName = imageType + "_" + timeNames[index]
    console.log(fileName)
    const ext = path.extname(imagePath)

    const distPath = RNFS.DocumentDirectoryPath + "/" + fileName + ext
    await RNFS.copyFile(imagePath, distPath)
    await AsyncStorage.setItem(fileName, distPath)

    if (imageType === "bg") {
      wallpaper.setBackgroundImages((prev) => {
        const newBgs = [...prev]
        newBgs[index] = { uri: "file://" + distPath }
        return newBgs
      })
    } else if (imageType === "fv") {
      wallpaper.setFvImages((prev) => {
        const newBgs = [...prev]
        newBgs[index] = { uri: "file://" + distPath }
        return newBgs
      })
    }
  }

  return (
    <SafeAreaView
      style={{
        width: Dimensions.get("window").width,
        height: Dimensions.get("window").height,
        backgroundColor: Colors[colorScheme].background,
        alignItems: "center",
        flex: 1,
        marginTop: StatusBar.currentHeight || 0,
        paddingHorizontal: 25,
      }}
    >
      <ScrollView
        style={{
          width: Dimensions.get("window").width,
        }}
      >
        {timeNames.map((name, index) => {
          return (
            <Fragment key={index}>
              <Text
                style={{
                  width: "100%",
                  color: Colors[colorScheme].text,
                  backgroundColor: Colors[colorScheme].background,
                }}
              >
                {name}
              </Text>
              <View
                style={{
                  flexDirection: "row",
                  width: "100%",
                  height: 200,
                }}
              >
                <Pressable
                  style={{
                    width: "100%",
                    height: "auto",
                    flex: 1,
                  }}
                  onPress={() => {
                    ImagePicker.openPicker({ mediaType: "photo" }).then(
                      (image) => {
                        if (image.path == undefined) return
                        saveImage("bg", index, image.path)
                      }
                    )
                  }}
                >
                  <Image
                    source={wallpaper.backgroundImages[index]}
                    style={{
                      width: "100%",
                      height: "auto",
                      flex: 1,
                    }}
                  />
                </Pressable>
                <Pressable
                  style={{
                    width: "100%",
                    height: "auto",
                    flex: 1,
                  }}
                  onPress={() => {
                    ImagePicker.openPicker({ mediaType: "photo" }).then(
                      (image) => {
                        if (image.path == undefined) return
                        saveImage("fv", index, image.path)
                      }
                    )
                  }}
                >
                  <Image
                    source={wallpaper.fvImages[index]}
                    style={{
                      width: "100%",
                      height: "auto",
                      flex: 1,
                    }}
                  />
                </Pressable>
              </View>
            </Fragment>
          )
        })}
      </ScrollView>
    </SafeAreaView>
  )
}
