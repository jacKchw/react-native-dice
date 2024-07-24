import { useFonts } from "expo-font"
import { Slot, Stack } from "expo-router"
import * as SplashScreen from "expo-splash-screen"
import { useEffect, useState } from "react"
import "react-native-reanimated"

import { WallPaperProvider } from "@/components/WallPaperProvider"

// // Prevent the splash screen from auto-hiding before asset loading is complete.
// SplashScreen.preventAutoHideAsync()

export default function RootLayout() {
  //   const [loaded] = useFonts({
  //     SpaceMono: require("../assets/fonts/SpaceMono-Regular.ttf"),
  //   })

  //   useEffect(() => {
  //     if (loaded) {
  //       SplashScreen.hideAsync()
  //     }
  //   }, [loaded])

  //   if (!loaded) {
  //     return null
  //   }

  return (
    <WallPaperProvider>
      {/* <Stack>
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen name="+not-found" />
      </Stack> */}
      <Slot />
    </WallPaperProvider>
  )
}
