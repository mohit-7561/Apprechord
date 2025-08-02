import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  TouchableOpacity,
  Image,
} from 'react-native';
import { useRouter } from 'expo-router';
import { Colors, Typography, Layout } from '../../constants';
import { Ionicons } from '@expo/vector-icons';

export default function ProfileScreen() {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState('portfolio');

  // Mock artist data
  const artist = {
    name: 'John Doe',
    type: 'Solo Artist',
    bio: 'Professional guitarist with over 10 years of experience. Specializing in rock, blues, and jazz. Available for live performances, studio sessions, and events.',
    location: 'Mumbai, India',
    rating: 4.8,
    reviewCount: 24,
    skills: ['Guitar', 'Vocals', 'Composition'],
    genres: ['Rock', 'Blues', 'Jazz'],
    portfolio: [
      { type: 'youtube', title: 'Live at The Music Café' },
      { type: 'spotify', title: 'Original Composition' },
      { type: 'soundcloud', title: 'Studio Session' },
    ],
    availability: ['Weekends', 'Evenings'],
    pricing: '₹5,000 - ₹15,000 per event',
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView>
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity 
            style={styles.backButton}
            onPress={() => router.back()}
          >
            <Ionicons name="arrow-back" size={24} color={Colors.text.light} />
          </TouchableOpacity>
        </View>
        
        {/* Profile Info */}
        <View style={styles.profileSection}>
          <View style={styles.profileImage}>
            <Text style={styles.profileInitial}>{artist.name.charAt(0)}</Text>
          </View>
          
          <Text style={styles.name}>{artist.name}</Text>
          <Text style={styles.type}>{artist.type}</Text>
          
          <View style={styles.ratingContainer}>
            <Ionicons name="star" size={16} color="#FFD700" />
            <Text style={styles.rating}>
              {artist.rating} ({artist.reviewCount} reviews)
            </Text>
          </View>
          
          <View style={styles.locationContainer}>
            <Ionicons name="location" size={16} color={Colors.text.secondary} />
            <Text style={styles.location}>{artist.location}</Text>
          </View>
          
          <View style={styles.actionButtons}>
            <TouchableOpacity style={styles.contactButton}>
              <Ionicons name="chatbubble" size={18} color={Colors.primary} />
              <Text style={styles.contactButtonText}>Message</Text>
            </TouchableOpacity>
            
            <TouchableOpacity style={styles.bookButton}>
              <Text style={styles.bookButtonText}>Book Now</Text>
            </TouchableOpacity>
          </View>
        </View>
        
        {/* Tabs */}
        <View style={styles.tabContainer}>
          <TouchableOpacity 
            style={[
              styles.tab, 
              activeTab === 'portfolio' && styles.activeTab
            ]}
            onPress={() => setActiveTab('portfolio')}
          >
            <Text 
              style={[
                styles.tabText,
                activeTab === 'portfolio' && styles.activeTabText
              ]}
            >
              Portfolio
            </Text>
          </TouchableOpacity>
          
          <TouchableOpacity 
            style={[
              styles.tab, 
              activeTab === 'about' && styles.activeTab
            ]}
            onPress={() => setActiveTab('about')}
          >
            <Text 
              style={[
                styles.tabText,
                activeTab === 'about' && styles.activeTabText
              ]}
            >
              About
            </Text>
          </TouchableOpacity>
          
          <TouchableOpacity 
            style={[
              styles.tab, 
              activeTab === 'reviews' && styles.activeTab
            ]}
            onPress={() => setActiveTab('reviews')}
          >
            <Text 
              style={[
                styles.tabText,
                activeTab === 'reviews' && styles.activeTabText
              ]}
            >
              Reviews
            </Text>
          </TouchableOpacity>
        </View>
        
        {/* Tab Content */}
        <View style={styles.tabContent}>
          {activeTab === 'portfolio' && (
            <View>
              <Text style={styles.sectionTitle}>Portfolio</Text>
              {artist.portfolio.map((item, index) => (
                <View key={index} style={styles.portfolioItem}>
                  <View style={styles.portfolioIconContainer}>
                    <Ionicons 
                      name={
                        item.type === 'youtube' ? 'logo-youtube' :
                        item.type === 'spotify' ? 'musical-note' : 'cloud'
                      } 
                      size={24} 
                      color={
                        item.type === 'youtube' ? '#FF0000' :
                        item.type === 'spotify' ? Colors.gradient.start : '#FF7700'
                      } 
                    />
                  </View>
                  <View style={styles.portfolioInfo}>
                    <Text style={styles.portfolioTitle}>{item.title}</Text>
                    <Text style={styles.portfolioType}>
                      {item.type.charAt(0).toUpperCase() + item.type.slice(1)}
                    </Text>
                  </View>
                </View>
              ))}
            </View>
          )}
          
          {activeTab === 'about' && (
            <View>
              <Text style={styles.sectionTitle}>About</Text>
              <Text style={styles.bioText}>{artist.bio}</Text>
              
              <Text style={styles.subsectionTitle}>Skills</Text>
              <View style={styles.tagsContainer}>
                {artist.skills.map((skill, index) => (
                  <View key={index} style={styles.tag}>
                    <Text style={styles.tagText}>{skill}</Text>
                  </View>
                ))}
              </View>
              
              <Text style={styles.subsectionTitle}>Genres</Text>
              <View style={styles.tagsContainer}>
                {artist.genres.map((genre, index) => (
                  <View key={index} style={styles.tag}>
                    <Text style={styles.tagText}>{genre}</Text>
                  </View>
                ))}
              </View>
              
              <Text style={styles.subsectionTitle}>Availability</Text>
              <View style={styles.tagsContainer}>
                {artist.availability.map((day, index) => (
                  <View key={index} style={styles.tag}>
                    <Text style={styles.tagText}>{day}</Text>
                  </View>
                ))}
              </View>
              
              <Text style={styles.subsectionTitle}>Pricing</Text>
              <Text style={styles.pricingText}>{artist.pricing}</Text>
            </View>
          )}
          
          {activeTab === 'reviews' && (
            <View>
              <Text style={styles.sectionTitle}>Reviews</Text>
              <View style={styles.reviewSummary}>
                <Text style={styles.reviewRating}>{artist.rating}</Text>
                <View style={styles.starsContainer}>
                  {[1, 2, 3, 4, 5].map((star) => (
                    <Ionicons 
                      key={star}
                      name={star <= Math.floor(artist.rating) ? "star" : star - 0.5 <= artist.rating ? "star-half" : "star-outline"} 
                      size={20} 
                      color="#FFD700" 
                    />
                  ))}
                </View>
                <Text style={styles.reviewCount}>Based on {artist.reviewCount} reviews</Text>
              </View>
            </View>
          )}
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
  header: {
    height: 200,
    backgroundColor: Colors.primary,
    padding: Layout.spacing.lg,
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(0,0,0,0.2)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  profileSection: {
    alignItems: 'center',
    paddingHorizontal: Layout.spacing.lg,
    marginTop: -50,
  },
  profileImage: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: Colors.secondary,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 3,
    borderColor: Colors.background.light,
  },
  profileInitial: {
    fontSize: Typography.fontSize.xxxl,
    fontWeight: Typography.fontWeight.bold,
    color: Colors.text.light,
  },
  name: {
    fontSize: Typography.fontSize.xl,
    fontWeight: Typography.fontWeight.bold,
    color: Colors.text.primary,
    marginTop: Layout.spacing.md,
  },
  type: {
    fontSize: Typography.fontSize.md,
    color: Colors.text.secondary,
    marginBottom: Layout.spacing.xs,
  },
  ratingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: Layout.spacing.xs,
  },
  rating: {
    fontSize: Typography.fontSize.sm,
    color: Colors.text.primary,
    marginLeft: 4,
  },
  locationContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: Layout.spacing.md,
  },
  location: {
    fontSize: Typography.fontSize.sm,
    color: Colors.text.secondary,
    marginLeft: 4,
  },
  actionButtons: {
    flexDirection: 'row',
    width: '100%',
    marginVertical: Layout.spacing.md,
  },
  contactButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: Layout.spacing.md,
    borderWidth: 1,
    borderColor: Colors.primary,
    borderRadius: Layout.borderRadius.medium,
    marginRight: Layout.spacing.sm,
  },
  contactButtonText: {
    color: Colors.primary,
    marginLeft: Layout.spacing.xs,
    fontWeight: Typography.fontWeight.medium,
  },
  bookButton: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: Layout.spacing.md,
    backgroundColor: Colors.primary,
    borderRadius: Layout.borderRadius.medium,
    marginLeft: Layout.spacing.sm,
  },
  bookButtonText: {
    color: Colors.text.light,
    fontWeight: Typography.fontWeight.medium,
  },
  tabContainer: {
    flexDirection: 'row',
    borderBottomWidth: 1,
    borderBottomColor: '#EEEEEE',
  },
  tab: {
    flex: 1,
    paddingVertical: Layout.spacing.md,
    alignItems: 'center',
  },
  activeTab: {
    borderBottomWidth: 2,
    borderBottomColor: Colors.primary,
  },
  tabText: {
    fontSize: Typography.fontSize.md,
    color: Colors.text.secondary,
  },
  activeTabText: {
    color: Colors.primary,
    fontWeight: Typography.fontWeight.medium,
  },
  tabContent: {
    padding: Layout.spacing.lg,
  },
  sectionTitle: {
    fontSize: Typography.fontSize.lg,
    fontWeight: Typography.fontWeight.semiBold,
    color: Colors.text.primary,
    marginBottom: Layout.spacing.md,
  },
  portfolioItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: Layout.spacing.md,
    backgroundColor: '#F5F5F5',
    borderRadius: Layout.borderRadius.medium,
    marginBottom: Layout.spacing.md,
  },
  portfolioIconContainer: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: Layout.spacing.md,
  },
  portfolioInfo: {
    flex: 1,
  },
  portfolioTitle: {
    fontSize: Typography.fontSize.md,
    fontWeight: Typography.fontWeight.medium,
    color: Colors.text.primary,
  },
  portfolioType: {
    fontSize: Typography.fontSize.sm,
    color: Colors.text.secondary,
  },
  bioText: {
    fontSize: Typography.fontSize.md,
    color: Colors.text.primary,
    lineHeight: Typography.lineHeight.relaxed,
    marginBottom: Layout.spacing.lg,
  },
  subsectionTitle: {
    fontSize: Typography.fontSize.md,
    fontWeight: Typography.fontWeight.semiBold,
    color: Colors.text.primary,
    marginTop: Layout.spacing.md,
    marginBottom: Layout.spacing.sm,
  },
  tagsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginBottom: Layout.spacing.md,
  },
  tag: {
    backgroundColor: '#F5F5F5',
    paddingHorizontal: Layout.spacing.md,
    paddingVertical: Layout.spacing.xs,
    borderRadius: Layout.borderRadius.pill,
    marginRight: Layout.spacing.sm,
    marginBottom: Layout.spacing.sm,
  },
  tagText: {
    fontSize: Typography.fontSize.sm,
    color: Colors.text.secondary,
  },
  pricingText: {
    fontSize: Typography.fontSize.md,
    color: Colors.text.primary,
    fontWeight: Typography.fontWeight.medium,
  },
  reviewSummary: {
    alignItems: 'center',
    paddingVertical: Layout.spacing.lg,
    marginBottom: Layout.spacing.md,
  },
  reviewRating: {
    fontSize: Typography.fontSize.xxxl,
    fontWeight: Typography.fontWeight.bold,
    color: Colors.text.primary,
  },
  starsContainer: {
    flexDirection: 'row',
    marginVertical: Layout.spacing.xs,
  },
  reviewCount: {
    fontSize: Typography.fontSize.sm,
    color: Colors.text.secondary,
  },
}); 