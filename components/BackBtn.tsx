import { Ionicons } from "@expo/vector-icons"
import { router } from "expo-router"
import { Pressable, Dimensions, Text, View } from "react-native"

export const BackBtn = () => {
  return (
    <View
      style={{
        width: Dimensions.get("window").width,
        paddingLeft: 25,
        paddingRight: 25,
        marginBottom: 25,
      }}
    >
      <Pressable
        style={{
          flexDirection: "row",
          gap: 10,
          alignSelf: "flex-start",
        }}
        onPress={() => {
          router.back()
        }}
      >
        <Ionicons name="arrow-back" size={24} color="white" />
        <Text style={{ color: "white", fontSize: 20 }}>Back</Text>
      </Pressable>
    </View>
  )
}
