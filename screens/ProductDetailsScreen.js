import React from "react";
import { View, Text, StyleSheet, ScrollView, Image } from "react-native";
import Colors from "../constants/color";

export default function ProductDetailsScreen({ route }) {
  const { product } = route.params;

  return (
    <ScrollView style={styles.container}>
      <Image source={{ uri: product.image }} style={styles.image} />
      <Text style={styles.title}>{product.title}</Text>
      <Text style={styles.price}>${product.price}</Text>
      <Text style={styles.description}>{product.description}</Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background, padding: 10 },
  image: { width: "100%", height: 300, resizeMode: "contain", marginBottom: 15 },
  title: { fontSize: 20, fontWeight: "bold", color: Colors.primary },
  price: { fontSize: 18, fontWeight: "600", color: Colors.secondary, marginVertical: 5 },
  description: { fontSize: 14, color: Colors.text },
});
