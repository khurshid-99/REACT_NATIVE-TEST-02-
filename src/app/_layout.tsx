import { StyleSheet, Text, View } from "react-native";
import { Stack } from "expo-router";
import FloatingNavBar from "@/components/FlotingNavBar";

export default function RootLayout() {
  return (
    <>
      <Stack
        screenOptions={{
          headerShown: false,
        }}
      />
      <FloatingNavBar />
    </>
  );
}

const styles = StyleSheet.create({});
