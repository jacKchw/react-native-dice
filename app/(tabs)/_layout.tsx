import { Slot, Tabs } from "expo-router"
import React from "react"

import { Colors } from "@/constants/Colors"
import { useColorScheme } from "@/hooks/useColorScheme"
import { MaterialCommunityIcons } from "@expo/vector-icons"
import { AntDesign } from "@expo/vector-icons"
import { Entypo } from "@expo/vector-icons"
import { Wallpaper } from "@/components/Wallpaper"
import { WallPaperProvider } from "@/components/WallPaperProvider"

export default function RootLayout() {
  const colorScheme = useColorScheme()
  return (
    <>
      <Tabs
        screenOptions={{
          tabBarActiveTintColor: Colors[colorScheme ?? "light"].tint,
          tabBarActiveBackgroundColor:
            Colors[colorScheme ?? "light"].background,
          tabBarInactiveBackgroundColor:
            Colors[colorScheme ?? "light"].background,
          headerShown: false,
          lazy: true,
          unmountOnBlur: true,
        }}
        initialRouteName="dice"
        sceneContainerStyle={{
          backgroundColor: "transparent",
        }}
      >
        <Tabs.Screen
          name="dice"
          options={{
            title: "Dice",
            tabBarIcon: ({ color, focused }) => (
              <MaterialCommunityIcons
                size={28}
                style={[{ marginBottom: -3 }]}
                name={focused ? "dice-3" : "dice-3-outline"}
                color={color}
              />
            ),
          }}
        />
        <Tabs.Screen
          name="omikuji"
          options={{
            tabBarIcon: ({ color, focused }) => (
              <AntDesign name="question" size={24} color={color} />
            ),
          }}
        />
        <Tabs.Screen
          name="log"
          options={{
            tabBarIcon: ({ color, focused }) => (
              <Entypo name="text-document" size={24} color={color} />
            ),
          }}
        />
        <Tabs.Screen
          name="setting/index"
          options={{
            title: "setting",
            tabBarIcon: ({ color, focused }) => (
              <AntDesign name="setting" size={24} color={color} />
            ),
          }}
        />
      </Tabs>
    </>
  )
}
