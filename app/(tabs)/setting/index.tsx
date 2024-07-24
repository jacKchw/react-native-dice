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
const timeNames = ["morning", "afternoon", "dusk", "ngiht"]

const saveImage = async (fileName: string, imagePath: string) => {
  const ext = path.extname(imagePath)

  const distPath = RNFS.DocumentDirectoryPath + "/" + fileName + ext
  await RNFS.copyFile(imagePath, distPath)
  await AsyncStorage.setItem(fileName, distPath)
}

export default function Index() {
  const [pickedImage, setPickedImage] = useState<PickerImage>()
  const colorScheme = useColorScheme() ?? "light"
  return (
    <View
      style={{
        flex: 1,
        backgroundColor: Colors[colorScheme].background,
      }}
    >
      <SafeAreaView
        style={{
          width: Dimensions.get("window").width,
          height: Dimensions.get("window").height,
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
                          saveImage("bg_" + name, image.path)
                        }
                      )
                    }}
                  >
                    <Image
                      source={backgrounds1[index]}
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
                          saveImage("fv_" + name, image.path)
                        }
                      )
                    }}
                  >
                    <Image
                      source={backgrounds2[index]}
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
          {pickedImage && (
            <Image
              source={{ uri: pickedImage?.path }}
              style={{
                width: "100%",
                height: 200,
              }}
            />
          )}
        </ScrollView>
      </SafeAreaView>
    </View>
  )
}
