import { Stack } from "expo-router"

export default function RootLayout() {
  return (
    <Stack>
      <Stack.Screen name="index" options={{ title: "Roll a dice" }} />
      <Stack.Screen name="add/index" options={{ title: "Add new option" }} />
    </Stack>
  )
}
