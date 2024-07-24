import { FC, ReactNode } from "react"
import { ImageBackground, Dimensions, StyleSheet, View } from "react-native"

const styles = StyleSheet.create({
  wallpaper: {
    flex: 1,
  },
})
export const WallPaperProvider: FC<{ children: ReactNode }> = ({
  children,
}) => {
  return (
    <View
      style={{
        width: Dimensions.get("screen").width,
        height: Dimensions.get("screen").height,
        flex: 1,
      }}
    >
      <ImageBackground
        source={require("@/assets/images/defaul-wallpaper/bg_morning.jpg")}
        resizeMode="cover"
        style={styles.wallpaper}
      >
        {children}
      </ImageBackground>
    </View>
  )
}
