import React from "react";
import { View, Text, StyleSheet, Linking, TouchableOpacity } from "react-native";
import Colors from "../constants/color";

export default function ContactScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Contact Us</Text>
      <TouchableOpacity onPress={() => Linking.openURL("mailto:support@brandpeek.com")}>
        <Text style={styles.link}>support@brandpeek.com</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background, padding: 20 },
  heading: { fontSize: 20, fontWeight: "bold", color: Colors.primary, marginBottom: 10 },
  link: { fontSize: 16, color: Colors.secondary },
});
