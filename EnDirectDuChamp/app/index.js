import React from "react";
import { View, StyleSheet } from "react-native";
import HomeScreen from "./HomeScreen"; // Assure-toi que le chemin correspond

export default function Index() {
  return (
    <View style={styles.container}>
      <HomeScreen />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1, // Important pour que HomeScreen prenne tout l'écran
  },
});