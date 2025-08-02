import React, { useState, useContext } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, FlatList } from 'react-native';
import { Colors, Typography, Layout } from '../../constants';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { SearchContext } from './_layout';
import Animated, { FadeInDown, FadeInUp } from 'react-native-reanimated';
import { LinearGradient } from 'expo-linear-gradient';

// Define types
interface Notification {
  id: string;
  title: string;
  message: string;
  type: 'gig' | 'collaboration' | 'message' | 'system';
  isRead: boolean;
  timestamp: string;
  action?: string;
}

// Mock notification data
const mockNotifications: Notification[] = [
  {
    id: '1',
    title: 'New Gig Opportunity',
    message: 'A new gig has been posted that matches your profile: "Live Music Night at The Music Café"',
    type: 'gig',
    isRead: false,
    timestamp: '2 minutes ago',
    action: 'View Details'
  },
  {
    id: '2',
    title: 'Collaboration Request',
    message: 'Sarah Johnson wants to collaborate on a new project. Check out their profile.',
    type: 'collaboration',
    isRead: false,
    timestamp: '1 hour ago',
    action: 'Respond'
  },
  {
    id: '3',
    title: 'Message from Venue',
    message: 'The Grand Hotel has sent you a message regarding your upcoming performance.',
    type: 'message',
    isRead: true,
    timestamp: '3 hours ago',
    action: 'Read Message'
  },
  {
    id: '4',
    title: 'Profile Update',
    message: 'Your profile has been successfully updated with new skills and experience.',
    type: 'system',
    isRead: true,
    timestamp: '1 day ago'
  },
  {
    id: '5',
    title: 'Payment Received',
    message: 'You have received a payment of ₹5000 for your recent gig at Blue Note Club.',
    type: 'system',
    isRead: false,
    timestamp: '2 days ago',
    action: 'View Details'
  },
  {
    id: '6',
    title: 'New Collaboration',
    message: 'A new collaboration opportunity has been posted: "Jazz Ensemble Looking for Drummer"',
    type: 'collaboration',
    isRead: false,
    timestamp: '3 days ago',
    action: 'View Details'
  }
];

export default function NotificationsScreen() {
  const router = useRouter();
  const [notifications, setNotifications] = useState<Notification[]>(mockNotifications);
  const { searchQuery } = useContext(SearchContext);
  
  // Filter notifications based on search query
  const filteredNotifications = notifications.filter(notification => {
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      return (
        notification.title.toLowerCase().includes(query) ||
        notification.message.toLowerCase().includes(query) ||
        notification.type.toLowerCase().includes(query)
      );
    }
    return true;
  });

  const markAsRead = (id: string) => {
    setNotifications(prev => 
      prev.map(notification => 
        notification.id === id 
          ? { ...notification, isRead: true }
          : notification
      )
    );
  };

  const getNotificationIcon = (type: string) => {
    switch (type) {
      case 'gig':
        return 'musical-notes';
      case 'collaboration':
        return 'people';
      case 'message':
        return 'mail';
      case 'system':
        return 'information-circle';
      default:
        return 'notifications';
    }
  };

  const getNotificationColor = (type: string) => {
    switch (type) {
      case 'gig':
        return Colors.primary;
      case 'collaboration':
        return Colors.secondary;
      case 'message':
        return Colors.accent;
      case 'system':
        return Colors.text.secondary;
      default:
        return Colors.primary;
    }
  };

  const renderNotificationItem = ({ item, index }: { item: Notification, index: number }) => (
    <Animated.View
      entering={FadeInDown.delay(index * 100).springify()}
    >
      <TouchableOpacity
        style={[
          styles.notificationCard,
          !item.isRead && styles.unreadNotification
        ]}
        onPress={() => markAsRead(item.id)}
        activeOpacity={0.8}
      >
        <LinearGradient
          colors={['rgba(20, 20, 20, 0.95)', 'rgba(15, 15, 15, 0.98)']}
          style={styles.cardGradient}
        >
          {/* Header with icon and timestamp */}
          <View style={styles.notificationHeader}>
            <View style={styles.iconContainer}>
              <Ionicons 
                name={getNotificationIcon(item.type) as any} 
                size={20} 
                color={getNotificationColor(item.type)} 
              />
            </View>
            <View style={styles.headerInfo}>
              <Text style={styles.notificationTitle}>{item.title}</Text>
              <Text style={styles.timestamp}>{item.timestamp}</Text>
            </View>
            {!item.isRead && <View style={styles.unreadDot} />}
          </View>

          {/* Message */}
          <Text style={styles.notificationMessage}>{item.message}</Text>

          {/* Action button if available */}
          {item.action && (
            <TouchableOpacity 
              style={styles.actionButton}
              onPress={() => console.log(`Action: ${item.action} for notification ${item.id}`)}
            >
              <Text style={styles.actionButtonText}>{item.action}</Text>
              <Ionicons name="arrow-forward" size={16} color={Colors.primary} />
            </TouchableOpacity>
          )}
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
          <Text style={styles.headerTitle}>Notifications</Text>
          <Text style={styles.headerSubtitle}>
            {notifications.filter(n => !n.isRead).length} unread notifications
          </Text>
        </LinearGradient>
      </Animated.View>

      {/* Content */}
      <FlatList
        data={filteredNotifications}
        renderItem={renderNotificationItem}
        keyExtractor={item => item.id}
        contentContainerStyle={styles.notificationsList}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <Animated.View
            style={styles.emptyState}
            entering={FadeInUp.delay(200)}
          >
            <Ionicons name="notifications-off" size={64} color={Colors.primary} />
            <Text style={styles.emptyTitle}>No notifications</Text>
            <Text style={styles.emptySubtitle}>
              {searchQuery ? 'Try adjusting your search terms' : 'You\'re all caught up!'}
            </Text>
          </Animated.View>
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
  notificationsList: {
    padding: Layout.spacing.lg,
  },
  notificationCard: {
    marginBottom: Layout.spacing.md,
    borderRadius: Layout.borderRadius.large,
    overflow: 'hidden',
    elevation: 4,
    shadowColor: Colors.glass.shadow,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
  },
  unreadNotification: {
    borderLeftWidth: 4,
    borderLeftColor: Colors.primary,
  },
  cardGradient: {
    padding: Layout.spacing.lg,
  },
  notificationHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: Layout.spacing.sm,
  },
  iconContainer: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(0,255,136,0.1)',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: Layout.spacing.sm,
  },
  headerInfo: {
    flex: 1,
  },
  notificationTitle: {
    fontSize: Typography.fontSize.md,
    fontWeight: '600',
    color: Colors.text.primary,
    marginBottom: 2,
  },
  timestamp: {
    fontSize: Typography.fontSize.xs,
    color: Colors.text.secondary,
  },
  unreadDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: Colors.primary,
  },
  notificationMessage: {
    fontSize: Typography.fontSize.sm,
    color: Colors.text.secondary,
    lineHeight: 20,
    marginBottom: Layout.spacing.sm,
  },
  actionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    backgroundColor: 'rgba(0,255,136,0.1)',
    paddingHorizontal: Layout.spacing.md,
    paddingVertical: Layout.spacing.xs,
    borderRadius: Layout.borderRadius.medium,
  },
  actionButtonText: {
    fontSize: Typography.fontSize.sm,
    fontWeight: '500',
    color: Colors.primary,
    marginRight: Layout.spacing.xs,
  },
  emptyState: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: Layout.spacing.xl,
  },
  emptyTitle: {
    fontSize: Typography.fontSize.lg,
    fontWeight: '500',
    color: Colors.text.secondary,
    marginTop: Layout.spacing.md,
  },
  emptySubtext: {
    fontSize: Typography.fontSize.md,
    color: Colors.text.secondary,
    marginTop: Layout.spacing.xs,
  },
}); 