import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, FlatList, Image, TouchableOpacity } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';

const ProfileScreen = ({ route }) => {
  // Get followed brands from navigation params
  const [followedBrands, setFollowedBrands] = useState(route.params?.followedBrands || []);
  
  // Sample user data
  const user = {
    name: "Alex Johnson",
    email: "alex@example.com",
    memberSince: "January 2023"
  };

  // Sample brand data - replace with your actual data source
  const allBrands = [
    {
      id: '1',
      name: 'Nike',
      logo: 'https://pngimg.com/uploads/nike/nike_PNG11.png',
      website: 'nike.com'
    },
    {
      id: '2',
      name: 'Samsung',
      logo: 'https://pngimg.com/uploads/samsung_logo/samsung_logo_PNG1.png',
      website: 'samsung.com'
    }
  ];

  // Filter to only get followed brands
  const favoriteBrands = allBrands.filter(brand => 
    followedBrands.includes(brand.id)
  );

  const handleUnfollow = (brandId) => {
    setFollowedBrands(prev => prev.filter(id => id !== brandId));
    // You would typically update your backend here
  };

  return (
    <LinearGradient
      colors={['#0066FF', '#000000']}
      style={styles.container}
    >
      <View style={styles.profileHeader}>
        <View style={styles.avatar}>
          <Ionicons name="person" size={50} color="rgba(255,255,255,0.8)" />
        </View>
        <Text style={styles.userName}>{user.name}</Text>
        <Text style={styles.userEmail}>{user.email}</Text>
        <Text style={styles.memberSince}>Member since {user.memberSince}</Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Following ({favoriteBrands.length})</Text>
        
        {favoriteBrands.length > 0 ? (
          <FlatList
            data={favoriteBrands}
            renderItem={({ item }) => (
              <View style={styles.brandItem}>
                <Image 
                  source={{ uri: item.logo }} 
                  style={styles.brandLogo} 
                  resizeMode="contain"
                />
                <View style={styles.brandInfo}>
                  <Text style={styles.brandName}>{item.name}</Text>
                  <Text style={styles.websiteText}>{item.website}</Text>
                </View>
                <TouchableOpacity 
                  style={styles.unfollowButton}
                  onPress={() => handleUnfollow(item.id)}
                >
                  <Ionicons name="heart" size={20} color="#e74c3c" />
                </TouchableOpacity>
              </View>
            )}
            keyExtractor={item => item.id}
          />
        ) : (
          <View style={styles.emptyContainer}>
            <Ionicons name="heart-dislike" size={50} color="rgba(255,255,255,0.3)" />
            <Text style={styles.emptyText}>No followed brands yet</Text>
          </View>
        )}
      </View>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  profileHeader: {
    alignItems: 'center',
    paddingVertical: 30,
  },
  avatar: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: 'rgba(255,255,255,0.1)',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 15,
    borderWidth: 2,
    borderColor: 'rgba(255,255,255,0.2)',
  },
  userName: {
    fontSize: 24,
    fontWeight: 'bold',
    color: 'white',
    marginBottom: 5,
  },
  userEmail: {
    fontSize: 16,
    color: 'rgba(255,255,255,0.7)',
    marginBottom: 5,
  },
  memberSince: {
    fontSize: 14,
    color: 'rgba(255,255,255,0.5)',
  },
  section: {
    flex: 1,
    paddingHorizontal: 20,
    paddingTop: 20,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: 'white',
    marginBottom: 15,
  },
  brandItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.1)',
    borderRadius: 10,
    padding: 15,
    marginBottom: 10,
  },
  brandLogo: {
    width: 40,
    height: 40,
    borderRadius: 20,
    marginRight: 15,
    backgroundColor: 'white',
  },
  brandInfo: {
    flex: 1,
  },
  brandName: {
    fontSize: 16,
    fontWeight: '600',
    color: 'white',
    marginBottom: 4,
  },
  websiteText: {
    fontSize: 12,
    color: 'rgba(255,255,255,0.7)',
  },
  unfollowButton: {
    padding: 8,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  emptyText: {
    color: 'rgba(255,255,255,0.7)',
    fontSize: 16,
    marginTop: 15,
  }
});

export default ProfileScreen;