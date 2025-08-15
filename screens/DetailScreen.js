import React from 'react';
import { View, Text, StyleSheet, Image, TouchableOpacity, Linking } from 'react-native';
import { useRoute } from '@react-navigation/native';

export default function DetailsScreen() {
  const route = useRoute();
  const { brand } = route.params;

  const handleWebsitePress = () => {
    if (brand.website) {
      // Check if the URL has http/https prefix
      let url = brand.website;
      if (!url.startsWith('http://') && !url.startsWith('https://')) {
        url = 'https://' + url;
      }
      
      Linking.canOpenURL(url).then(supported => {
        if (supported) {
          Linking.openURL(url);
        } else {
          console.log("Don't know how to open URI: " + url);
        }
      }).catch(err => {
        console.error('An error occurred', err);
      });
    }
  };

  return (
    <View style={styles.container}>
      {brand.logo && (
        <Image 
          source={{ uri: brand.logo }} 
          style={styles.logo} 
          resizeMode="contain"
        />
      )}
      <Text style={styles.brandName}>{brand.name}</Text>
      <Text style={styles.description}>{brand.description}</Text>
      {brand.website && (
        <TouchableOpacity 
          style={styles.websiteButton}
          onPress={handleWebsitePress}
        >
          <Text style={styles.websiteText}>Visit Website</Text>
        </TouchableOpacity>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
  },
  logo: {
    width: 120,
    height: 120,
    alignSelf: 'center',
    marginBottom: 20,
  },
  brandName: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 10,
    textAlign: 'center',
  },
  description: {
    fontSize: 16,
    lineHeight: 24,
    marginBottom: 20,
  },
  websiteButton: {
    backgroundColor: '#3498db',
    padding: 12,
    borderRadius: 8,
    alignItems: 'center',
  },
  websiteText: {
    color: 'white',
    fontWeight: 'bold',
  },
});