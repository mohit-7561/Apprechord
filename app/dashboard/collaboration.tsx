import React, { useContext } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  ScrollView, 
  TouchableOpacity,
  Dimensions,
} from 'react-native';
import { useRouter } from 'expo-router';
import { Colors, Typography, Layout } from '../../constants';
import { Ionicons } from '@expo/vector-icons';
import { SearchContext } from './_layout';
import Animated, { FadeInDown, ZoomIn, FadeInUp } from 'react-native-reanimated';
import { LinearGradient } from 'expo-linear-gradient';

const { width } = Dimensions.get('window');

// Define types
interface Collaboration {
  id: string;
  title: string;
  description: string;
  postedBy: string;
  location: string;
  date: string;
  genre: string;
  type: string;
  compensation: string;
  urgency?: 'high' | 'medium' | 'low';
}

// Mock collaboration data
const mockCollaborations: Collaboration[] = [
  {
    id: '1',
    title: 'Looking for a guitarist for studio session',
    description: 'I need a guitarist for a studio recording session next month. The project involves recording 5 original songs in the rock genre.',
    postedBy: 'Rahul Sharma',
    location: 'Mumbai, India',
    date: '2 days ago',
    genre: 'Rock',
    type: 'Studio Session',
    compensation: '₹15,000',
    urgency: 'high',
  },
  {
    id: '2',
    title: 'Bass player needed for upcoming gigs',
    description: 'Our band is looking for a bass player to join us for upcoming gigs. We have 3 shows lined up in the next two months.',
    postedBy: 'Fusion Band',
    location: 'Delhi, India',
    date: '1 week ago',
    genre: 'Fusion',
    type: 'Live Performance',
    compensation: '₹8,000 per show',
    urgency: 'medium',
  },
  {
    id: '3',
    title: 'Vocalist for music video',
    description: 'Looking for a female vocalist for a music video shoot. The song is already recorded, this is for video appearance only.',
    postedBy: 'Vishal Productions',
    location: 'Bangalore, India',
    date: '3 days ago',
    genre: 'Pop',
    type: 'Music Video',
    compensation: '₹25,000',
    urgency: 'low',
  },
  {
    id: '4',
    title: 'Drummer for jazz ensemble',
    description: 'Seeking an experienced jazz drummer for regular weekend performances at our club. Must have strong jazz fundamentals.',
    postedBy: 'Blue Note Club',
    location: 'Chennai, India',
    date: '5 days ago',
    genre: 'Jazz',
    type: 'Regular Gig',
    compensation: '₹12,000 per month',
    urgency: 'medium',
  },
];

export default function CollaborationScreen() {
  const router = useRouter();
  const { searchQuery } = useContext(SearchContext);
  
  // Filter collaborations based on search query
  const filteredCollaborations = mockCollaborations.filter(collab => {
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      return (
        collab.title.toLowerCase().includes(query) ||
        collab.description.toLowerCase().includes(query) ||
        collab.postedBy.toLowerCase().includes(query) ||
        collab.genre.toLowerCase().includes(query) ||
        collab.location.toLowerCase().includes(query)
      );
    }
    return true;
  });

  const getUrgencyColor = (urgency?: string) => {
    switch (urgency) {
      case 'high': return '#FF4444';
      case 'medium': return '#FFD700';
      case 'low': return '#00FF88';
      default: return Colors.primary;
    }
  };

  const renderCollaborationCard = (collab: Collaboration, index: number) => (
    <Animated.View 
      key={collab.id}
      entering={FadeInDown.delay(index * 100).springify()}
    >
      <TouchableOpacity 
        style={styles.card}
        onPress={() => router.push(`/collaboration/${collab.id}`)}
        activeOpacity={0.8}
      >
        <LinearGradient
          colors={['rgba(20, 20, 20, 0.95)', 'rgba(15, 15, 15, 0.98)']}
          style={styles.cardGradient}
        >
          {/* Header with urgency indicator */}
          <View style={styles.cardHeader}>
            <View style={styles.posterInfo}>
              <View style={styles.avatar}>
                <Ionicons name="person" size={20} color={Colors.primary} />
              </View>
              <View>
                <Text style={styles.posterName}>{collab.postedBy}</Text>
                <Text style={styles.date}>{collab.date}</Text>
              </View>
            </View>
            {collab.urgency && (
              <View style={[styles.urgencyBadge, { backgroundColor: getUrgencyColor(collab.urgency) }]}>
                <Text style={styles.urgencyText}>{collab.urgency.toUpperCase()}</Text>
              </View>
            )}
          </View>
          
          {/* Title and Description */}
          <Text style={styles.title}>{collab.title}</Text>
          <Text style={styles.description} numberOfLines={3}>
            {collab.description}
          </Text>
          
          {/* Compensation */}
          <View style={styles.compensationContainer}>
            <Ionicons name="cash" size={16} color={Colors.primary} />
            <Text style={styles.compensationText}>{collab.compensation}</Text>
          </View>
          
          {/* Tags */}
          <View style={styles.tagsContainer}>
            <View style={styles.tag}>
              <Ionicons name="location" size={12} color={Colors.primary} />
              <Text style={styles.tagText}>{collab.location}</Text>
            </View>
            
            <View style={styles.tag}>
              <Ionicons name="musical-notes" size={12} color={Colors.primary} />
              <Text style={styles.tagText}>{collab.genre}</Text>
            </View>
            
            <View style={styles.tag}>
              <Ionicons name="mic" size={12} color={Colors.primary} />
              <Text style={styles.tagText}>{collab.type}</Text>
            </View>
          </View>
        </LinearGradient>
      </TouchableOpacity>
    </Animated.View>
  );
  
  return (
    <View style={styles.container}>
      {/* Header Section */}
      <Animated.View 
        style={styles.headerSection}
        entering={FadeInUp.duration(600)}
      >
        <LinearGradient
          colors={[Colors.gradient.start, Colors.gradient.middle, Colors.gradient.end]}
          style={styles.headerGradient}
        >
          <Text style={styles.headerTitle}>Collaborations</Text>
          <Text style={styles.headerSubtitle}>Find musicians or post opportunities</Text>
        </LinearGradient>
      </Animated.View>

      {/* Content */}
      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {filteredCollaborations.length > 0 ? (
          filteredCollaborations.map((collab, index) => renderCollaborationCard(collab, index))
        ) : (
          <Animated.View 
            style={styles.emptyState}
            entering={FadeInUp.delay(200)}
          >
            <Ionicons name="people" size={64} color={Colors.primary} />
            <Text style={styles.emptyTitle}>No collaborations found</Text>
            <Text style={styles.emptySubtitle}>
              {searchQuery ? 'Try adjusting your search terms' : 'Be the first to post a collaboration opportunity'}
            </Text>
          </Animated.View>
        )}
      </ScrollView>
      
      {/* Floating Action Button */}
      <Animated.View 
        style={styles.floatingButtonContainer}
        entering={ZoomIn.delay(300).springify()}
      >
        <TouchableOpacity 
          style={styles.floatingButton}
          onPress={() => router.push('/dashboard/post')}
          activeOpacity={0.8}
        >
          <LinearGradient
            colors={[Colors.primary, Colors.secondary]}
            style={styles.buttonGradient}
          >
            <Ionicons name="add" size={24} color={Colors.text.light} />
            <Text style={styles.buttonText}>Post</Text>
          </LinearGradient>
        </TouchableOpacity>
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background.light,
  },
  headerSection: {
    marginBottom: Layout.spacing.md,
  },
  headerGradient: {
    paddingVertical: Layout.spacing.xl,
    paddingHorizontal: Layout.spacing.lg,
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: Typography.fontSize.xxl,
    fontWeight: '700',
    color: Colors.text.light,
    marginBottom: Layout.spacing.xs,
  },
  headerSubtitle: {
    fontSize: Typography.fontSize.md,
    color: Colors.text.light,
    opacity: 0.9,
  },
  content: {
    flex: 1,
    paddingHorizontal: Layout.spacing.lg,
  },
  card: {
    marginBottom: Layout.spacing.md,
    borderRadius: Layout.borderRadius.large,
    overflow: 'hidden',
    elevation: 4,
    shadowColor: Colors.glass.shadow,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
  },
  cardGradient: {
    padding: Layout.spacing.lg,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: Layout.spacing.md,
  },
  posterInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(0,255,136,0.1)',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: Layout.spacing.sm,
  },
  posterName: {
    fontSize: Typography.fontSize.md,
    fontWeight: '600',
    color: Colors.text.primary,
    marginBottom: 2,
  },
  date: {
    fontSize: Typography.fontSize.xs,
    color: Colors.text.secondary,
  },
  urgencyBadge: {
    paddingHorizontal: Layout.spacing.sm,
    paddingVertical: 4,
    borderRadius: Layout.borderRadius.pill,
  },
  urgencyText: {
    fontSize: Typography.fontSize.xs,
    fontWeight: '600',
    color: Colors.text.light,
  },
  title: {
    fontSize: Typography.fontSize.lg,
    fontWeight: '700',
    color: Colors.text.primary,
    marginBottom: Layout.spacing.sm,
    lineHeight: 24,
  },
  description: {
    fontSize: Typography.fontSize.md,
    color: Colors.text.secondary,
    marginBottom: Layout.spacing.md,
    lineHeight: 20,
  },
  compensationContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(0,255,136,0.1)',
    paddingHorizontal: Layout.spacing.md,
    paddingVertical: Layout.spacing.sm,
    borderRadius: Layout.borderRadius.medium,
    marginBottom: Layout.spacing.md,
    alignSelf: 'flex-start',
  },
  compensationText: {
    fontSize: Typography.fontSize.md,
    fontWeight: '600',
    color: Colors.primary,
    marginLeft: Layout.spacing.xs,
  },
  tagsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  tag: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(0,255,136,0.1)',
    paddingHorizontal: Layout.spacing.sm,
    paddingVertical: 6,
    borderRadius: Layout.borderRadius.pill,
    marginRight: Layout.spacing.sm,
    marginBottom: Layout.spacing.xs,
    borderWidth: 1,
    borderColor: 'rgba(0,255,136,0.2)',
  },
  tagText: {
    fontSize: Typography.fontSize.xs,
    color: Colors.primary,
    marginLeft: 4,
    fontWeight: '500',
  },
  emptyState: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: Layout.spacing.xxl * 2,
  },
  emptyTitle: {
    fontSize: Typography.fontSize.lg,
    fontWeight: '600',
    color: Colors.text.primary,
    marginTop: Layout.spacing.lg,
    marginBottom: Layout.spacing.sm,
  },
  emptySubtitle: {
    fontSize: Typography.fontSize.md,
    color: Colors.text.secondary,
    textAlign: 'center',
    paddingHorizontal: Layout.spacing.xl,
  },
  floatingButtonContainer: {
    position: 'absolute',
    bottom: Layout.spacing.lg,
    right: Layout.spacing.lg,
    shadowColor: Colors.glass.shadow,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 6,
  },
  floatingButton: {
    borderRadius: Layout.borderRadius.large,
    overflow: 'hidden',
  },
  buttonGradient: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: Layout.spacing.lg,
    paddingVertical: Layout.spacing.md,
  },
  buttonText: {
    fontSize: Typography.fontSize.md,
    fontWeight: '600',
    color: Colors.text.light,
    marginLeft: Layout.spacing.xs,
  },
}); 