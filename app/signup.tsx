import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, SafeAreaView, ScrollView, Image, Dimensions } from 'react-native';
import { useRouter } from 'expo-router';
import { Colors, Typography, Layout } from '../constants';
import { Ionicons } from '@expo/vector-icons';
import Animated, { 
  FadeIn, 
  FadeInDown, 
  FadeInUp, 
  SlideInRight,
  interpolate,
  useAnimatedScrollHandler,
  useAnimatedStyle,
  useSharedValue
} from 'react-native-reanimated';
import { LinearGradient } from 'expo-linear-gradient';

const { width } = Dimensions.get('window');

export default function SignupScreen() {
  const router = useRouter();
  const scrollY = useSharedValue(0);

  const scrollHandler = useAnimatedScrollHandler({
    onScroll: (event) => {
      scrollY.value = event.contentOffset.y;
    },
  });

  const headerAnimatedStyle = useAnimatedStyle(() => {
    return {
      transform: [
        {
          translateY: interpolate(
            scrollY.value,
            [-50, 0, 100],
            [0, 0, -10],
            'clamp'
          ),
        },
      ],
      // Remove opacity animation to keep header visible
    };
  });

  const navigateToDetails = (userType: string) => {
    router.push({
      pathname: '/signup/details',
      params: { userType }
    });
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Fixed Header */}
      <Animated.View style={[styles.header, headerAnimatedStyle]}>
        <LinearGradient
          style={styles.backgroundGradient}
          colors={[Colors.gradient.start, Colors.gradient.middle, Colors.gradient.end]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
        >
          <TouchableOpacity 
            style={styles.backButton}
            onPress={() => router.back()}
          >
            <Ionicons name="arrow-back" size={24} color={Colors.text.light} />
          </TouchableOpacity>
          
          <Animated.View entering={FadeInDown.duration(800).springify()}>
            <Text style={styles.headerTitle}>Join Apprechord</Text>
            <Text style={styles.headerSubtitle}>Start your musical journey today</Text>
          </Animated.View>
          
          {/* Music note decorations */}
          <Animated.View 
            style={[styles.musicNote, styles.musicNote1]} 
            entering={FadeIn.delay(300).duration(1000)}
          >
            <Ionicons name="musical-notes" size={28} color="rgba(255,255,255,0.3)" />
          </Animated.View>
          <Animated.View 
            style={[styles.musicNote, styles.musicNote2]} 
            entering={FadeIn.delay(500).duration(1000)}
          >
            <Ionicons name="musical-note" size={22} color="rgba(255,255,255,0.2)" />
          </Animated.View>
        </LinearGradient>
      </Animated.View>

      <Animated.ScrollView 
        contentContainerStyle={styles.scrollContainer}
        onScroll={scrollHandler}
        scrollEventThrottle={16}
      >
        <View style={styles.contentContainer}>
          <Animated.Text 
            style={styles.title}
            entering={FadeInDown.duration(600).springify()}
          >
            Select your account type
          </Animated.Text>
          
          <Animated.View 
            style={styles.optionsContainer}
            entering={FadeInUp.delay(300).duration(800)}
          >
            <TouchableOpacity 
              style={styles.optionCard}
              onPress={() => navigateToDetails('solo')}
            >
              <LinearGradient
                colors={['rgba(139, 69, 19, 0.1)', 'rgba(139, 69, 19, 0.02)']}
                style={styles.cardGradient}
              >
                <View style={styles.cardContent}>
                  <View style={styles.optionIconContainer}>
                    <Ionicons name="person" size={36} color={Colors.primary} />
                  </View>
                  <Text style={styles.optionTitle}>Solo Artist</Text>
                  <Text style={styles.optionDescription}>
                    For individual musicians, singers, DJs, and performers
                  </Text>
                  
                  <View style={styles.divider} />
                  
                  <View style={styles.optionFeatures}>
                    <View style={styles.featureItem}>
                      <Ionicons name="checkmark-circle" size={18} color={Colors.primary} />
                      <Text style={styles.featureText}>Find gigs</Text>
                    </View>
                    <View style={styles.featureItem}>
                      <Ionicons name="checkmark-circle" size={18} color={Colors.primary} />
                      <Text style={styles.featureText}>Connect with bands</Text>
                    </View>
                    <View style={styles.featureItem}>
                      <Ionicons name="checkmark-circle" size={18} color={Colors.primary} />
                      <Text style={styles.featureText}>Showcase your talent</Text>
                    </View>
                  </View>
                  
                  <View style={styles.cardFooter}>
                    <Ionicons name="arrow-forward-circle" size={24} color={Colors.primary} />
                  </View>
                </View>
              </LinearGradient>
            </TouchableOpacity>
            
            <TouchableOpacity 
              style={styles.optionCard}
              onPress={() => navigateToDetails('group')}
            >
              <LinearGradient
                colors={['rgba(160, 82, 45, 0.1)', 'rgba(160, 82, 45, 0.02)']}
                style={styles.cardGradient}
              >
                <View style={styles.cardContent}>
                  <View style={[styles.optionIconContainer, styles.groupIcon]}>
                    <Ionicons name="people" size={36} color={Colors.secondary} />
                  </View>
                  <Text style={[styles.optionTitle, styles.groupTitle]}>Group/Band</Text>
                  <Text style={styles.optionDescription}>
                    For bands, groups, orchestras, and ensembles
                  </Text>
                  
                  <View style={styles.divider} />
                  
                  <View style={styles.optionFeatures}>
                    <View style={styles.featureItem}>
                      <Ionicons name="checkmark-circle" size={18} color={Colors.secondary} />
                      <Text style={styles.featureText}>Book venues</Text>
                    </View>
                    <View style={styles.featureItem}>
                      <Ionicons name="checkmark-circle" size={18} color={Colors.secondary} />
                      <Text style={styles.featureText}>Find new members</Text>
                    </View>
                    <View style={styles.featureItem}>
                      <Ionicons name="checkmark-circle" size={18} color={Colors.secondary} />
                      <Text style={styles.featureText}>Manage group calendar</Text>
                    </View>
                  </View>
                  
                  <View style={styles.cardFooter}>
                    <Ionicons name="arrow-forward-circle" size={24} color={Colors.secondary} />
                  </View>
                </View>
              </LinearGradient>
            </TouchableOpacity>
            
            <TouchableOpacity 
              style={styles.optionCard}
              onPress={() => navigateToDetails('non-artist')}
            >
              <LinearGradient
                colors={['rgba(205, 133, 63, 0.1)', 'rgba(205, 133, 63, 0.02)']}
                style={styles.cardGradient}
              >
                <View style={styles.cardContent}>
                  <View style={[styles.optionIconContainer, styles.venueIcon]}>
                    <Ionicons name="business" size={36} color={Colors.accent} />
                  </View>
                  <Text style={[styles.optionTitle, styles.venueTitle]}>Venue/Client</Text>
                  <Text style={styles.optionDescription}>
                    For venues, event managers, and clients
                  </Text>
                  
                  <View style={styles.divider} />
                  
                  <View style={styles.optionFeatures}>
                    <View style={styles.featureItem}>
                      <Ionicons name="checkmark-circle" size={18} color={Colors.accent} />
                      <Text style={styles.featureText}>Post gig opportunities</Text>
                    </View>
                    <View style={styles.featureItem}>
                      <Ionicons name="checkmark-circle" size={18} color={Colors.accent} />
                      <Text style={styles.featureText}>Find artists</Text>
                    </View>
                    <View style={styles.featureItem}>
                      <Ionicons name="checkmark-circle" size={18} color={Colors.accent} />
                      <Text style={styles.featureText}>Manage bookings</Text>
                    </View>
                  </View>
                  
                  <View style={styles.cardFooter}>
                    <Ionicons name="arrow-forward-circle" size={24} color={Colors.accent} />
                  </View>
                </View>
              </LinearGradient>
            </TouchableOpacity>
          </Animated.View>
          
          <Animated.View 
            style={styles.loginContainer}
            entering={FadeIn.delay(800).duration(600)}
          >
            <Text style={styles.loginText}>Already have an account?</Text>
            <TouchableOpacity onPress={() => router.push('/login')}>
              <Text style={styles.loginLink}>Log In</Text>
            </TouchableOpacity>
          </Animated.View>
        </View>
      </Animated.ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background.light,
  },
  header: {
    width: '100%',
    height: 180,
    position: 'absolute',
    top: 0,
    left: 0,
    zIndex: 10,
    overflow: 'hidden',
    backgroundColor: Colors.background.light, // Add background color
  },
  backgroundGradient: {
    width: '100%',
    height: '100%',
    paddingTop: 40,
    paddingHorizontal: Layout.spacing.lg,
    borderBottomLeftRadius: Layout.borderRadius.large, // Add rounded corners
    borderBottomRightRadius: Layout.borderRadius.large,
  },
  headerTitle: {
    fontSize: Typography.fontSize.xxxl,
    fontWeight: '700',
    color: Colors.text.light,
    marginBottom: 4,
    textShadowColor: 'rgba(0, 0, 0, 0.2)', // Add text shadow
    textShadowOffset: { width: 0, height: 2 },
    textShadowRadius: 4,
  },
  headerSubtitle: {
    fontSize: Typography.fontSize.md,
    color: 'rgba(255, 255, 255, 0.9)',
    textShadowColor: 'rgba(0, 0, 0, 0.1)', // Add subtle text shadow
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 2,
  },
  backButton: {
    marginBottom: Layout.spacing.md,
  },
  scrollContainer: {
    flexGrow: 1,
    paddingTop: 180, // Match header height
  },
  contentContainer: {
    padding: Layout.spacing.lg,
    paddingBottom: Layout.spacing.xxl,
  },
  title: {
    fontSize: Typography.fontSize.xl,
    fontWeight: '600',
    color: Colors.text.primary,
    marginBottom: Layout.spacing.lg,
    textAlign: 'center',
  },
  optionsContainer: {
    marginTop: Layout.spacing.md,
  },
  optionCard: {
    marginBottom: Layout.spacing.lg,
    borderRadius: Layout.borderRadius.large,
    overflow: 'hidden',
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
  },
  cardGradient: {
    borderRadius: Layout.borderRadius.large,
  },
  cardContent: {
    padding: Layout.spacing.lg,
    backgroundColor: 'rgba(10, 10, 10, 0.98)', // Nearly black for card background
  },
  optionIconContainer: {
    width: 70,
    height: 70,
    borderRadius: 35,
    backgroundColor: 'rgba(139, 69, 19, 0.1)',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: Layout.spacing.md,
  },
  groupIcon: {
    backgroundColor: 'rgba(160, 82, 45, 0.1)',
  },
  venueIcon: {
    backgroundColor: 'rgba(205, 133, 63, 0.1)',
  },
  optionTitle: {
    fontSize: Typography.fontSize.xl,
    fontWeight: '600',
    color: Colors.primary, // Vibrant green
    marginBottom: Layout.spacing.xs,
  },
  groupTitle: {
    color: Colors.secondary, // Darker green
  },
  venueTitle: {
    color: Colors.accent, // Bright green
  },
  optionDescription: {
    fontSize: Typography.fontSize.sm,
    color: Colors.text.primary, // White for high contrast
    marginBottom: Layout.spacing.md,
    lineHeight: 20,
  },
  divider: {
    height: 1,
    backgroundColor: 'rgba(0,255,136,0.15)', // Subtle green divider
    marginVertical: Layout.spacing.md,
  },
  optionFeatures: {
    marginTop: Layout.spacing.sm,
  },
  featureItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: Layout.spacing.sm,
  },
  featureText: {
    fontSize: Typography.fontSize.sm,
    color: Colors.text.primary, // White for high contrast
    marginLeft: Layout.spacing.xs,
  },
  cardFooter: {
    alignItems: 'flex-end',
    marginTop: Layout.spacing.md,
  },
  loginContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: Layout.spacing.xl,
  },
  loginText: {
    fontSize: Typography.fontSize.md,
    color: Colors.text.secondary,
    marginRight: Layout.spacing.xs,
  },
  loginLink: {
    fontSize: Typography.fontSize.md,
    fontWeight: '600',
    color: Colors.primary,
  },
  musicNote: {
    position: 'absolute',
  },
  musicNote1: {
    top: 30,
    right: 30,
  },
  musicNote2: {
    bottom: 40,
    right: 60,
  },
}); 