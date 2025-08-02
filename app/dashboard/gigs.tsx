import React, { useState, useContext } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, FlatList, Image } from 'react-native';
import { Colors, Typography, Layout } from '../../constants';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { SearchContext } from './_layout';
import GlassmorphicCard from '../../components/GlassmorphicCard';
import GradientButton from '../../components/GradientButton';
import Animated, { FadeInDown, FadeInRight } from 'react-native-reanimated';

// Define types
interface Gig {
  id: string;
  title: string;
  venue: string;
  date: string;
  price: string;
  genre: string;
  location: string;
}

// Mock data for gigs
const mockGigs: Gig[] = [
  {
    id: '1',
    title: 'Live Music Night',
    venue: 'The Music Café',
    date: 'Fri, 15 Oct • 8:00 PM',
    price: '₹5000',
    genre: 'Rock, Pop',
    location: 'Mumbai',
  },
  {
    id: '2',
    title: 'Wedding Performance',
    venue: 'Grand Hotel',
    date: 'Sat, 16 Oct • 6:00 PM',
    price: '₹15000',
    genre: 'Classical, Bollywood',
    location: 'Delhi',
  },
  {
    id: '3',
    title: 'Corporate Event',
    venue: 'Tech Park',
    date: 'Mon, 18 Oct • 5:00 PM',
    price: '₹8000',
    genre: 'Jazz, Instrumental',
    location: 'Bangalore',
  },
  {
    id: '4',
    title: 'Restaurant Performance',
    venue: 'Spice Garden',
    date: 'Wed, 20 Oct • 7:30 PM',
    price: '₹4000',
    genre: 'Acoustic, Folk',
    location: 'Chennai',
  },
  {
    id: '5',
    title: 'College Festival',
    venue: 'University Campus',
    date: 'Fri, 22 Oct • 6:00 PM',
    price: '₹10000',
    genre: 'Rock, Hip-hop',
    location: 'Pune',
  },
];

export default function GigsScreen() {
  const router = useRouter();
  const [selectedFilter, setSelectedFilter] = useState('All');
  const { searchQuery } = useContext(SearchContext);
  
  const filters = ['All', 'Rock', 'Pop', 'Jazz', 'Classical', 'Folk'];
  
  // Filter gigs based on search query and selected filter
  const filteredGigs = mockGigs.filter(gig => {
    // Filter by category
    if (selectedFilter !== 'All' && !gig.genre.includes(selectedFilter)) {
      return false;
    }
    
    // Filter by search query
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      return (
        gig.title.toLowerCase().includes(query) ||
        gig.venue.toLowerCase().includes(query) ||
        gig.location.toLowerCase().includes(query) ||
        gig.genre.toLowerCase().includes(query)
      );
    }
    
    return true;
  });
  
  const renderGigItem = ({ item, index }: { item: Gig, index: number }) => (
    <Animated.View
      entering={FadeInDown.delay(index * 100).springify()}
    >
      <GlassmorphicCard
        style={styles.gigCard}
        onPress={() => router.push(`/gig/${item.id}`)}
        animatePress={true}
      >
        <View style={styles.gigImagePlaceholder}>
          <Ionicons name="musical-notes" size={32} color={Colors.primary} />
        </View>
        <View style={styles.gigInfo}>
          <Text style={styles.gigTitle}>{item.title}</Text>
          <Text style={styles.gigVenue}>{item.venue}</Text>
          <Text style={styles.gigDate}>{item.date}</Text>
          <View style={styles.gigDetails}>
            <View style={styles.gigLocation}>
              <Ionicons name="location" size={14} color={Colors.text.secondary} />
              <Text style={styles.gigLocationText}>{item.location}</Text>
            </View>
            <View style={styles.gigGenre}>
              <Ionicons name="musical-notes" size={14} color={Colors.text.secondary} />
              <Text style={styles.gigGenreText}>{item.genre}</Text>
            </View>
          </View>
          <View style={styles.gigPriceTag}>
            <Text style={styles.gigPrice}>{item.price}</Text>
          </View>
          <GradientButton
            title="Apply"
            onPress={() => console.log(`Applied to ${item.title}`)}
            size="small"
            rounded={true}
            style={styles.applyButton}
            textStyle={styles.applyButtonText}
          />
        </View>
      </GlassmorphicCard>
    </Animated.View>
  );

  return (
    <View style={styles.container}>
      <ScrollView 
        horizontal 
        showsHorizontalScrollIndicator={false} 
        style={styles.filtersContainer}
        contentContainerStyle={styles.filtersContentContainer}
      >
        {filters.map((filter, index) => (
          <Animated.View
            key={filter}
            entering={FadeInRight.delay(index * 50).springify()}
          >
            <TouchableOpacity
              style={[
                styles.filterChip,
                selectedFilter === filter && styles.activeFilterChip
              ]}
              onPress={() => setSelectedFilter(filter)}
            >
              <Text
                style={[
                  styles.filterChipText,
                  selectedFilter === filter && styles.activeFilterChipText
                ]}
              >
                {filter}
              </Text>
            </TouchableOpacity>
          </Animated.View>
        ))}
      </ScrollView>
      
      <FlatList
        data={filteredGigs}
        renderItem={renderGigItem}
        keyExtractor={item => item.id}
        contentContainerStyle={styles.gigsList}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Ionicons name="search" size={48} color={Colors.text.secondary} />
            <Text style={styles.emptyText}>No gigs found</Text>
            <Text style={styles.emptySubtext}>Try adjusting your filters</Text>
          </View>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background.light,
  },
  filtersContainer: {
    paddingHorizontal: Layout.spacing.md,
    paddingVertical: Layout.spacing.md,
  },
  filtersContentContainer: {
    paddingRight: Layout.spacing.lg,
  },
  filterChip: {
    paddingHorizontal: Layout.spacing.md,
    paddingVertical: Layout.spacing.xs,
    backgroundColor: Colors.glass.background,
    borderRadius: Layout.borderRadius.pill,
    marginRight: Layout.spacing.sm,
    borderWidth: 1,
    borderColor: Colors.glass.border,
  },
  activeFilterChip: {
    backgroundColor: Colors.primary,
  },
  filterChipText: {
    fontSize: Typography.fontSize.sm,
    color: Colors.text.secondary,
    fontFamily: Typography.fontFamily.primary,
  },
  activeFilterChipText: {
    color: Colors.text.light,
    fontWeight: '500',
  },
  gigsList: {
    padding: Layout.spacing.md,
  },
  gigCard: {
    marginBottom: Layout.spacing.lg,
    overflow: 'hidden',
  },
  gigImagePlaceholder: {
    height: 120,
    backgroundColor: 'rgba(139, 69, 19, 0.1)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  gigInfo: {
    padding: Layout.spacing.md,
  },
  gigTitle: {
    fontSize: Typography.fontSize.lg,
    fontWeight: '700',
    color: Colors.text.primary,
    marginBottom: Layout.spacing.xs,
    fontFamily: Typography.fontFamily.primary,
  },
  gigVenue: {
    fontSize: Typography.fontSize.md,
    color: Colors.text.primary,
    marginBottom: Layout.spacing.xs,
    fontFamily: Typography.fontFamily.primary,
  },
  gigDate: {
    fontSize: Typography.fontSize.sm,
    color: Colors.text.secondary,
    marginBottom: Layout.spacing.md,
    fontFamily: Typography.fontFamily.primary,
  },
  gigDetails: {
    flexDirection: 'row',
    marginBottom: Layout.spacing.md,
  },
  gigLocation: {
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: Layout.spacing.md,
  },
  gigLocationText: {
    fontSize: Typography.fontSize.xs,
    color: Colors.text.secondary,
    marginLeft: 4,
    fontFamily: Typography.fontFamily.primary,
  },
  gigGenre: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  gigGenreText: {
    fontSize: Typography.fontSize.xs,
    color: Colors.text.secondary,
    marginLeft: 4,
    fontFamily: Typography.fontFamily.primary,
  },
  gigPriceTag: {
    alignSelf: 'flex-start',
    backgroundColor: 'rgba(139, 69, 19, 0.1)',
    paddingHorizontal: Layout.spacing.md,
    paddingVertical: Layout.spacing.xs,
    borderRadius: Layout.borderRadius.pill,
    marginBottom: Layout.spacing.md,
  },
  gigPrice: {
    fontSize: Typography.fontSize.md,
    fontWeight: '500',
    color: Colors.primary,
    fontFamily: Typography.fontFamily.primary,
  },
  applyButton: {
    marginTop: Layout.spacing.xs,
  },
  applyButtonText: {
    color: Colors.text.dark, // Dark text for better visibility on green background
  },
  emptyContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: Layout.spacing.xl,
  },
  emptyText: {
    fontSize: Typography.fontSize.lg,
    fontWeight: '500',
    color: Colors.text.secondary,
    marginTop: Layout.spacing.md,
    fontFamily: Typography.fontFamily.primary,
  },
  emptySubtext: {
    fontSize: Typography.fontSize.md,
    color: Colors.text.secondary,
    marginTop: Layout.spacing.xs,
    fontFamily: Typography.fontFamily.primary,
  },
  featuredBadge: {
    paddingHorizontal: Layout.spacing.sm,
    paddingVertical: 4,
    backgroundColor: 'rgba(139, 69, 19, 0.1)',
    borderRadius: Layout.borderRadius.small,
    alignSelf: 'flex-start',
    marginBottom: Layout.spacing.xs,
  },
  filterButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: Layout.spacing.md,
    paddingVertical: Layout.spacing.xs,
    borderRadius: Layout.borderRadius.medium,
    backgroundColor: 'rgba(139, 69, 19, 0.1)',
    marginRight: Layout.spacing.sm,
  },
}); 