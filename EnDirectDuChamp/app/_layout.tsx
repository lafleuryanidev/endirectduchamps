// app/(tabs)/index.js
import React from "react";
import { View } from "react-native";
import HomeScreen from "@/app/HomeScreen";

export default function TabsScreen() {
  return (
    <View style={{ flex: 1 }}>
      <HomeScreen />
    </View>
  );
}
