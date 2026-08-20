import { View, Pressable, Text, StyleSheet } from "react-native";
import { router } from "expo-router";

export default function FloatingNavBar() {
  return (
    <View style={styles.navbar}>
      <Pressable onPress={() => router.push("/")}>
        <Text>Home</Text>
      </Pressable>

      <Pressable onPress={() => router.push("/explore")}>
        <Text>Explore</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  navbar: {
    position: "absolute",
    bottom: 20,
    left: 20,
    right: 20,
    height: 60,
    borderRadius: 30,
    backgroundColor: "white",
    flexDirection: "row",
    justifyContent: "space-around",
    alignItems: "center",
  },
});
