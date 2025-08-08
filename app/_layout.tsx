import { Slot } from "expo-router"
import { WallPaperProvider } from "@/components/WallPaperProvider"

export default function RootLayout() {
  return (
    <WallPaperProvider>
      <Slot />
    </WallPaperProvider>
  )
}
