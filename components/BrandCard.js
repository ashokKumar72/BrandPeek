// components/BrandCard.js
import React from 'react';
import { View, Text, Image, TouchableOpacity, StyleSheet } from 'react-native';
import { useNavigation } from '@react-navigation/native';

const BrandCard = ({ brand }) => {
  const navigation = useNavigation();

  return (
    <TouchableOpacity 
      style={styles.card}
      onPress={() => navigation.navigate('BrandDetail', { brand })}
    >
      <Image 
        source={{ uri: brand.logo }} 
        style={styles.logo} 
        resizeMode="contain"
      />
      <View style={styles.info}>
        <Text style={styles.name}>{brand.name}</Text>
        <Text style={styles.description}>{brand.description}</Text>
        <Text style={styles.website}>{brand.website}</Text>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    backgroundColor: 'rgba(255,255,255,0.1)',
    borderRadius: 12,
    padding: 15,
    marginBottom: 12,
    alignItems: 'center',
  },
  logo: {
    width: 60,
    height: 60,
    borderRadius: 30,
    marginRight: 15,
  },
  info: {
    flex: 1,
  },
  name: {
    color: 'white',
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 5,
  },
  description: {
    color: 'rgba(255,255,255,0.7)',
    fontSize: 14,
    marginBottom: 5,
  },
  website: {
    color: '#3498db',
    fontSize: 12,
  }
});

export default BrandCard;