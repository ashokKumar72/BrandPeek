// screens/AboutScreen.js
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import colors from '../constants/color';

export default function AboutScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>About BRANDPEEK</Text>
      <Text style={styles.text}>
        BRANDPEEK is a simple app to explore and save your favorite fashion brands.
        This project is built with React Native and React Navigation for learning purposes.
      </Text>
      <Text style={styles.text}>
        Developer: Ashok Kumar
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background, padding: 16 },
  title: { fontSize: 24, fontWeight: 'bold', marginBottom: 12, color: colors.primary },
  text: { fontSize: 16, color: colors.text, marginBottom: 8 }
});
