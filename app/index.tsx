import { View, StyleSheet, TouchableOpacity, Text, Image } from 'react-native';
import { Link } from 'expo-router';
import { Colors, Typography, Layout } from '../constants';
import { useState, useEffect } from 'react';
import Animated, { FadeIn, SlideInDown } from 'react-native-reanimated';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';

export default function HomeScreen() {
  const [showButtons, setShowButtons] = useState(false);

  useEffect(() => {
    // Show buttons immediately to improve perceived performance
    const timer = setTimeout(() => {
      setShowButtons(true);
    }, 150); // Reduced delay for better user experience
    
    return () => clearTimeout(timer);
  }, []);

  return (
    <View style={styles.container}>
      <LinearGradient
        colors={[Colors.gradient.start, Colors.gradient.middle, Colors.gradient.end]}
        style={styles.gradientBackground}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
      />
      
      {/* Background decorative elements - simplified animations */}
      <View style={[styles.decorativeCircle, styles.decorativeCircle1]}>
        <Animated.View 
          style={{ width: '100%', height: '100%', opacity: 0 }} 
          entering={FadeIn.duration(800)}
        />
      </View>
      <View style={[styles.decorativeCircle, styles.decorativeCircle2]}>
        <Animated.View 
          style={{ width: '100%', height: '100%', opacity: 0 }} 
          entering={FadeIn.duration(800)}
        />
      </View>
      
      <View style={styles.logoContainer}>
        <View>
          <Animated.Text 
            style={styles.appName}
            entering={FadeIn.duration(600)}
          >
            APPRECHORD
          </Animated.Text>
          <Animated.Text 
            style={styles.tagline}
            entering={FadeIn.delay(100).duration(600)}
          >
            Rhythm. Harmony. Expression.
          </Animated.Text>
        </View>
      </View>

      <View style={styles.featureContainer}>
        <Animated.View 
          entering={FadeIn.duration(600)}
          style={styles.featureRow}
        >
          <View style={styles.featureItem}>
            <View style={styles.featureIcon}>
              <Ionicons name="musical-notes" size={24} color="#FFFFFF" />
            </View>
            <Text style={styles.featureText}>Find gigs</Text>
          </View>
          <View style={styles.featureItem}>
            <View style={styles.featureIcon}>
              <Ionicons name="people" size={24} color="#FFFFFF" />
            </View>
            <Text style={styles.featureText}>Connect with artists</Text>
          </View>
        </Animated.View>
      </View>

      {showButtons && (
        <View style={styles.buttonContainer}>
          <Animated.View 
            style={{ width: '100%' }}
            entering={FadeIn.duration(600)}
          >
            <Link href="/signup" asChild>
              <TouchableOpacity style={styles.button}>
                <Text style={styles.buttonText}>Get Started</Text>
              </TouchableOpacity>
            </Link>
            
            <Link href="/login" asChild>
              <TouchableOpacity style={styles.outlineButton}>
                <Text style={styles.outlineButtonText}>Login</Text>
              </TouchableOpacity>
            </Link>
            
            <Text style={styles.termsText}>
              By continuing, you agree to our Terms of Service and Privacy Policy
            </Text>
          </Animated.View>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: Layout.spacing.lg,
    overflow: 'hidden',
  },
  gradientBackground: {
    position: 'absolute',
    left: 0,
    right: 0,
    top: 0,
    bottom: 0,
  },
  logoContainer: {
    alignItems: 'center',
    marginBottom: Layout.spacing.xl,
    zIndex: 2,
  },
  appName: {
    fontSize: Typography.fontSize.xxxl,
    fontWeight: '700',
    color: Colors.text.light,
    marginBottom: Layout.spacing.xs,
    textAlign: 'center',
  },
  tagline: {
    fontSize: Typography.fontSize.md,
    fontWeight: '500',
    color: Colors.text.light,
    opacity: 0.8,
    textAlign: 'center',
  },
  decorativeCircle: {
    position: 'absolute',
    borderRadius: 300,
    opacity: 0.15,
  },
  decorativeCircle1: {
    backgroundColor: Colors.text.light,
    width: 300,
    height: 300,
    top: -100,
    right: -100,
  },
  decorativeCircle2: {
    backgroundColor: Colors.text.light,
    width: 200,
    height: 200,
    bottom: -50,
    left: -50,
  },
  featureContainer: {
    width: '100%',
    marginBottom: Layout.spacing.xl,
    zIndex: 2,
    alignItems: 'center',
  },
  featureRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    width: '80%',
  },
  featureItem: {
    alignItems: 'center',
    marginHorizontal: Layout.spacing.lg,
  },
  featureIcon: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: Layout.spacing.sm,
  },
  featureIconText: {
    fontSize: 24,
  },
  featureText: {
    color: Colors.text.light,
    fontSize: Typography.fontSize.sm,
    textAlign: 'center',
  },
  buttonContainer: {
    width: '100%',
    marginTop: Layout.spacing.md,
    zIndex: 2,
  },
  button: {
    backgroundColor: Colors.text.light,
    paddingVertical: Layout.spacing.md,
    paddingHorizontal: Layout.spacing.lg,
    borderRadius: Layout.borderRadius.medium,
    alignItems: 'center',
    marginBottom: Layout.spacing.md,
  },
  buttonText: {
    color: Colors.gradient.start,
    fontSize: Typography.fontSize.md,
    fontWeight: '600',
  },
  outlineButton: {
    borderWidth: 1,
    borderColor: Colors.text.light,
    paddingVertical: Layout.spacing.md,
    paddingHorizontal: Layout.spacing.lg,
    borderRadius: Layout.borderRadius.medium,
    alignItems: 'center',
  },
  outlineButtonText: {
    color: Colors.text.light,
    fontSize: Typography.fontSize.md,
    fontWeight: '600',
  },
  termsText: {
    color: Colors.text.light,
    opacity: 0.7,
    fontSize: Typography.fontSize.xs,
    textAlign: 'center',
    marginTop: Layout.spacing.lg,
  },
}); 