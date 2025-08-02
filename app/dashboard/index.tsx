import React from 'react';
import { View, Text, StyleSheet, SafeAreaView, TouchableOpacity, ScrollView, Image } from 'react-native';
import { Colors, Typography, Layout } from '../../constants';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';

export default function DashboardScreen() {
  const router = useRouter();
  
  // Sample gig data with images
  const featuredGigs = [
    {
      id: 1,
      title: 'Live Music Night',
      venue: 'The Music Café',
      date: 'Fri, 15 Oct • 8:00 PM',
      price: '₹5000',
      image: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=400&h=300&fit=crop'
    },
    {
      id: 2,
      title: 'Jazz Evening',
      venue: 'Blue Note Lounge',
      date: 'Sat, 16 Oct • 7:30 PM',
      price: '₹3500',
      image: 'https://images.unsplash.com/photo-1516280440614-37939bbacd81?w=400&h=300&fit=crop'
    },
    {
      id: 3,
      title: 'Rock Concert',
      venue: 'The Arena',
      date: 'Sun, 17 Oct • 9:00 PM',
      price: '₹8000',
      image: 'https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?w=400&h=300&fit=crop'
    }
  ];
  
  // Sample artist data with Indian names and profile images
  const nearbyArtists = [
    {
      id: 1,
      name: 'Priya Sharma',
      genre: 'Classical, Fusion',
      image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face'
    },
    {
      id: 2,
      name: 'Arjun Singh',
      genre: 'Rock, Blues',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face'
    },
    {
      id: 3,
      name: 'Meera Patel',
      genre: 'Jazz, Soul',
      image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face'
    },
    {
      id: 4,
      name: 'Rahul Verma',
      genre: 'Pop, Electronic',
      image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face'
    }
  ];
  
  return (
    <SafeAreaView style={styles.container}>
      <ScrollView style={styles.content} contentContainerStyle={styles.scrollContent}>
        {/* Welcome Section */}
        <View style={styles.welcomeSection}>
          <Text style={styles.welcomeText}>Welcome to Apprechord</Text>
          <Text style={styles.subtitleText}>Connect with artists and venues</Text>
        </View>
        
        {/* Quick Actions */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Quick Actions</Text>
          <View style={styles.quickActions}>
            <TouchableOpacity style={styles.actionCard}>
              <Ionicons name="musical-notes" size={32} color={Colors.primary} />
              <Text style={styles.actionText}>Find Gigs</Text>
            </TouchableOpacity>
            
            <TouchableOpacity style={styles.actionCard}>
              <Ionicons name="people" size={32} color={Colors.primary} />
              <Text style={styles.actionText} numberOfLines={1}>Collaborate</Text>
            </TouchableOpacity>
            
            <TouchableOpacity style={styles.actionCard}>
              <Ionicons name="mic" size={32} color={Colors.primary} />
              <Text style={styles.actionText}>Post a Gig</Text>
            </TouchableOpacity>
          </View>
        </View>
        
        {/* Featured Gigs */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Featured Gigs</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            {featuredGigs.map((gig) => (
              <View key={gig.id} style={styles.gigCard}>
                <Image 
                  source={{ uri: gig.image }}
                  style={styles.gigImage}
                  resizeMode="cover"
                />
                <View style={styles.gigInfo}>
                  <Text style={styles.gigTitle}>{gig.title}</Text>
                  <Text style={styles.gigVenue}>{gig.venue}</Text>
                  <Text style={styles.gigDate}>{gig.date}</Text>
                  <View style={styles.gigPriceTag}>
                    <Text style={styles.gigPrice}>{gig.price}</Text>
                  </View>
                </View>
              </View>
            ))}
          </ScrollView>
        </View>
        
        {/* Nearby Artists */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Nearby Artists</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            {nearbyArtists.map((artist) => (
              <View key={artist.id} style={styles.artistCard}>
                <Image 
                  source={{ uri: artist.image }}
                  style={styles.artistAvatar}
                  resizeMode="cover"
                />
                <Text style={styles.artistName}>{artist.name}</Text>
                <Text style={styles.artistGenre}>{artist.genre}</Text>
              </View>
            ))}
          </ScrollView>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background.light,
  },
  content: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: Layout.spacing.xl,
  },
  welcomeSection: {
    padding: Layout.spacing.lg,
    backgroundColor: Colors.primary,
  },
  welcomeText: {
    fontSize: Typography.fontSize.xl,
    fontWeight: 700,
    color: Colors.text.dark, // Dark text for better visibility on green background
  },
  subtitleText: {
    fontSize: Typography.fontSize.md,
    color: Colors.text.dark, // Dark text for better visibility on green background
    opacity: 0.8,
  },
  section: {
    padding: Layout.spacing.lg,
  },
  sectionTitle: {
    fontSize: Typography.fontSize.lg,
    fontWeight: 600,
    marginBottom: Layout.spacing.md,
    color: Colors.text.primary,
  },
  quickActions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  actionCard: {
    backgroundColor: 'rgba(20, 20, 20, 0.95)', // Dark background
    padding: Layout.spacing.md,
    borderRadius: Layout.borderRadius.medium,
    alignItems: 'center',
    width: '30%',
    borderWidth: 1,
    borderColor: 'rgba(0,255,136,0.15)', // Subtle green border
  },
  actionText: {
    marginTop: Layout.spacing.sm,
    fontSize: Typography.fontSize.sm,
    color: Colors.text.primary, // White text
    textAlign: 'center',
  },
  gigCard: {
    width: 250,
    marginRight: Layout.spacing.lg,
    borderRadius: Layout.borderRadius.medium,
    backgroundColor: 'rgba(20, 20, 20, 0.95)', // Dark background
    overflow: 'hidden',
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    borderWidth: 1,
    borderColor: 'rgba(0,255,136,0.15)', // Subtle green border
  },
  gigImage: {
    width: '100%',
    height: 120,
    borderTopLeftRadius: Layout.borderRadius.medium,
    borderTopRightRadius: Layout.borderRadius.medium,
  },
  gigInfo: {
    padding: Layout.spacing.md,
  },
  gigTitle: {
    fontSize: Typography.fontSize.md,
    fontWeight: 600,
    color: Colors.text.primary, // White text
    marginBottom: 2,
  },
  gigVenue: {
    fontSize: Typography.fontSize.sm,
    color: Colors.text.primary, // White text for better visibility
    marginBottom: 2,
  },
  gigDate: {
    fontSize: Typography.fontSize.sm,
    color: Colors.text.primary, // White text for better visibility
    marginBottom: Layout.spacing.xs,
  },
  gigPriceTag: {
    alignSelf: 'flex-start',
    backgroundColor: 'rgba(0,255,136,0.2)', // Green background
    paddingHorizontal: Layout.spacing.sm,
    paddingVertical: 2,
    borderRadius: Layout.borderRadius.small,
  },
  gigPrice: {
    fontSize: Typography.fontSize.sm,
    color: Colors.text.primary, // White text on green background
    fontWeight: 500,
  },
  artistCard: {
    width: 100,
    alignItems: 'center',
    marginRight: Layout.spacing.md,
  },
  artistAvatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    marginBottom: Layout.spacing.xs,
  },
  artistName: {
    fontSize: Typography.fontSize.sm,
    fontWeight: 500,
    color: Colors.text.primary, // White text
    textAlign: 'center',
  },
  artistGenre: {
    fontSize: Typography.fontSize.xs,
    color: Colors.text.primary, // White text for better visibility
    textAlign: 'center',
  }
}); 