import React, { useEffect, useState } from 'react';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { View, StyleSheet, Platform } from 'react-native';
import { Colors } from '../constants';
import * as Font from 'expo-font';
import { Asset } from 'expo-asset';
import { Ionicons } from '@expo/vector-icons';
import * as SplashScreenLib from 'expo-splash-screen';
import preloadIcons from '../utils/iconPreloader';
import Animated, { 
  useSharedValue, 
  useAnimatedStyle, 
  withTiming, 
  Easing,
  FadeIn,
  withDelay
} from 'react-native-reanimated';
import { LinearGradient } from 'expo-linear-gradient';

// Keep the native splash screen visible until we're ready
SplashScreenLib.preventAutoHideAsync().catch((error) => {
  console.warn('Error preventing splash screen from auto-hiding:', error);
});

export default function RootLayout() {
  const [appIsReady, setAppIsReady] = useState(false);
  const [showLogoAnimation, setShowLogoAnimation] = useState(true);
  const [showMainApp, setShowMainApp] = useState(false);
  
  // Animation values
  const opacity = useSharedValue(0);
  const scale = useSharedValue(0.7);
  const letterSpacing = useSharedValue(0);
  const backgroundOpacity = useSharedValue(1);

  useEffect(() => {
    async function prepare() {
      try {
        console.log("Starting app initialization...");
        
        // Load fonts
        await Font.loadAsync({
          ...Ionicons.font,
          'SpaceMono': require('../assets/fonts/SpaceMono-Regular.ttf'),
        });
        
        // Preload icons
        preloadIcons();
        
        // Load images
        await Asset.loadAsync([
          require('../assets/images/icon.png'),
          require('../assets/images/splash-icon.png'),
        ]);
        
        console.log("Resources loaded successfully");
      } catch (e) {
        console.warn("Error loading resources:", e);
      } finally {
        console.log("Setting app as ready");
        setAppIsReady(true);
        
        // Hide the native splash screen
        await SplashScreenLib.hideAsync();
      }
    }

    prepare();
  }, []);

  // Handle animations
  useEffect(() => {
    if (appIsReady) {
      // Add initial delay before starting the animation
      const initialDelay = 800;
      
      // Fade in animation with delay and longer duration
      opacity.value = withDelay(
        initialDelay,
        withTiming(1, { 
          duration: 1500, 
          easing: Easing.bezier(0.16, 1, 0.3, 1) 
        })
      );
      
      // Scale in with slight bounce effect
      scale.value = withDelay(
        initialDelay,
        withTiming(1, { 
          duration: 1500, 
          easing: Easing.bezier(0.34, 1.56, 0.64, 1) 
        })
      );
      
      // Wait longer before starting the fade out animation
      const timer = setTimeout(() => {
        // Show the main app before starting the fade out
        setShowMainApp(true);
        
        // Fade out with expansion
        opacity.value = withTiming(0, { 
          duration: 1400, 
          easing: Easing.bezier(0.22, 1, 0.36, 1) 
        });
        
        scale.value = withTiming(1.2, { 
          duration: 1400, 
          easing: Easing.bezier(0.22, 1, 0.36, 1) 
        });
        
        letterSpacing.value = withTiming(8, { 
          duration: 1400, 
          easing: Easing.bezier(0.22, 1, 0.36, 1) 
        });
        
        // Fade out background gradually
        backgroundOpacity.value = withTiming(0, {
          duration: 1600,
          easing: Easing.bezier(0.22, 1, 0.36, 1)
        });
        
        // Hide logo animation after fade out completes
        setTimeout(() => {
          setShowLogoAnimation(false);
        }, 1400);
      }, 4000); // Extended to ensure text stays visible for 2-3 seconds after appearing
      
      return () => clearTimeout(timer);
    }
  }, [appIsReady]);

  // Animated styles
  const animatedTextStyle = useAnimatedStyle(() => {
    return {
      opacity: opacity.value,
      transform: [{ scale: scale.value }],
      letterSpacing: letterSpacing.value
    };
  });
  
  const animatedBackgroundStyle = useAnimatedStyle(() => {
    return {
      opacity: backgroundOpacity.value
    };
  });

  // If app isn't ready yet, show nothing (native splash screen is still visible)
  if (!appIsReady) {
    return null;
  }

  // Once app is ready, show our logo animation or the main app
  return (
    <>
      <StatusBar style="auto" />
      
      {showMainApp && (
        <Animated.View 
          style={StyleSheet.absoluteFill}
          entering={FadeIn.duration(1000).delay(200)}
        >
          <Stack
            screenOptions={{
              headerShown: false,
              contentStyle: {
                backgroundColor: Colors.background.light,
              },
              animation: 'fade',
              animationDuration: 300,
              headerStyle: {
                backgroundColor: Colors.background.light,
              },
              headerTintColor: Colors.text.primary,
            }}
          >
            <Stack.Screen name="index" />
            <Stack.Screen name="signup" />
            <Stack.Screen name="login" />
            <Stack.Screen
              name="signup/details"
              options={{
                presentation: 'card',
              }}
            />
            <Stack.Screen
              name="dashboard"
              options={{
                headerShown: false,
              }}
            />
          </Stack>
        </Animated.View>
      )}
      
      {showLogoAnimation && (
        <View style={StyleSheet.absoluteFill}>
          <Animated.View style={[StyleSheet.absoluteFill, animatedBackgroundStyle]}>
            <LinearGradient
              colors={[Colors.gradient.start, Colors.gradient.middle, Colors.gradient.end]}
              style={styles.gradientBackground}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
            />
          </Animated.View>
          
          <View style={styles.logoContainer}>
            <Animated.Text style={[styles.appTitle, animatedTextStyle]}>
              Apprechord
            </Animated.Text>
          </View>
        </View>
      )}
    </>
  );
}

const styles = StyleSheet.create({
  logoContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  gradientBackground: {
    position: 'absolute',
    left: 0,
    right: 0,
    top: 0,
    bottom: 0,
  },
  appTitle: {
    fontSize: 42,
    fontWeight: '600',
    color: Colors.text.light,
    fontFamily: Platform.OS === 'ios' ? 'Helvetica Neue' : 'sans-serif-medium',
  }
});
