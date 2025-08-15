import React, { useState } from 'react';
import { 
  View, 
  Text, 
  Image, 
  StyleSheet, 
  TouchableOpacity, 
  Linking,
  ScrollView,
  Share
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons, MaterialIcons } from '@expo/vector-icons';

const BrandDetailScreen = ({ route, navigation }) => {
  const { brand } = route.params;
  const [isFollowing, setIsFollowing] = useState(false);

  // Handle website link press
  const handleWebsitePress = () => {
    const url = brand.website.startsWith('http') ? brand.website : `https://${brand.website}`;
    Linking.openURL(url).catch(err => console.error("Couldn't open URL", err));
  };

  // Handle share functionality
  const handleShare = async () => {
    try {
      await Share.share({
        message: `Check out ${brand.name}: ${brand.website}`,
        url: brand.website,
        title: brand.name
      });
    } catch (error) {
      console.error("Sharing failed", error);
    }
  };

  // Toggle follow status
  const toggleFollow = () => {
    setIsFollowing(!isFollowing);
    // Here you would typically update your backend
  };

  return (
    <LinearGradient
      colors={['#0066FF', '#000000']}
      style={styles.container}
    >
      <ScrollView contentContainerStyle={styles.scrollContainer}>
        {/* Header with back button */}
        <View style={styles.header}>
          <TouchableOpacity onPress={() => navigation.goBack()}>
            <Ionicons name="arrow-back" size={24} color="white" />
          </TouchableOpacity>
          <TouchableOpacity onPress={handleShare}>
            <MaterialIcons name="share" size={24} color="white" />
          </TouchableOpacity>
        </View>

        {/* Brand Logo and Name */}
        <View style={styles.brandHeader}>
          <Image 
            source={{ uri: brand.logo }} 
            style={styles.logo} 
            resizeMode="contain"
          />
          <Text style={styles.brandName}>{brand.name}</Text>
        </View>

        {/* About Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>About</Text>
          <Text style={styles.description}>{brand.description}</Text>
        </View>

        {/* Stats Section */}
        <View style={styles.statsContainer}>
          <View style={styles.statItem}>
            <Text style={styles.statNumber}>1.2M</Text>
            <Text style={styles.statLabel}>Followers</Text>
          </View>
          <View style={styles.statItem}>
            <Text style={styles.statNumber}>1947</Text>
            <Text style={styles.statLabel}>Founded</Text>
          </View>
          <View style={styles.statItem}>
            <Text style={styles.statNumber}>150+</Text>
            <Text style={styles.statLabel}>Countries</Text>
          </View>
        </View>

        {/* Action Buttons */}
        <View style={styles.actionsContainer}>
          <TouchableOpacity 
            style={[
              styles.actionButton, 
              styles.websiteButton,
              { flexDirection: 'row', alignItems: 'center' }
            ]} 
            onPress={handleWebsitePress}
          >
            <Ionicons name="globe" size={20} color="white" />
            <Text style={styles.actionButtonText}>Visit Website</Text>
          </TouchableOpacity>

          <TouchableOpacity 
            style={[
              styles.actionButton, 
              isFollowing ? styles.followingButton : styles.followButton
            ]}
            onPress={toggleFollow}
          >
            <Ionicons 
              name={isFollowing ? "checkmark" : "add"} 
              size={20} 
              color="white" 
            />
            <Text style={styles.actionButtonText}>
              {isFollowing ? 'Following' : 'Follow Brand'}
            </Text>
          </TouchableOpacity>
        </View>

        {/* Additional Brand Info */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Products</Text>
          <Text style={styles.description}>
            {brand.products || 'No product information available'}
          </Text>
        </View>
      </ScrollView>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollContainer: {
    paddingBottom: 30,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    padding: 20,
    paddingTop: 50,
  },
  brandHeader: {
    alignItems: 'center',
    paddingBottom: 20,
  },
  logo: {
    width: 120,
    height: 120,
    borderRadius: 60,
    marginBottom: 15,
  },
  brandName: {
    fontSize: 28,
    fontWeight: 'bold',
    color: 'white',
    textAlign: 'center',
  },
  section: {
    paddingHorizontal: 20,
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: 'white',
    marginBottom: 10,
  },
  description: {
    fontSize: 16,
    lineHeight: 24,
    color: 'rgba(255,255,255,0.8)',
  },
  statsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginVertical: 20,
    paddingHorizontal: 20,
  },
  statItem: {
    alignItems: 'center',
  },
  statNumber: {
    fontSize: 20,
    fontWeight: 'bold',
    color: 'white',
    marginBottom: 5,
  },
  statLabel: {
    fontSize: 14,
    color: 'rgba(255,255,255,0.7)',
  },
  actionsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    marginBottom: 30,
  },
  actionButton: {
    flex: 1,
    paddingVertical: 15,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
  },
  websiteButton: {
    backgroundColor: 'rgba(255,255,255,0.2)',
    marginRight: 10,
  },
  followButton: {
    backgroundColor: '#3498db',
    marginLeft: 10,
  },
  followingButton: {
    backgroundColor: '#2ecc71',
    marginLeft: 10,
  },
  actionButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
    marginLeft: 8,
  },
});

export default BrandDetailScreen;