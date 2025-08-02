import React, { useEffect } from 'react';
import { View, StyleSheet } from 'react-native';
import Animated, { 
  useSharedValue, 
  useAnimatedStyle, 
  withTiming, 
  Easing,
  runOnJS
} from 'react-native-reanimated';
import { Colors } from '../constants';
import AnimatedAppTitle from './AnimatedAppTitle';
import { LinearGradient } from 'expo-linear-gradient';

interface SplashScreenProps {
  onAnimationComplete: () => void;
}

const SplashScreen: React.FC<SplashScreenProps> = ({ onAnimationComplete }) => {
  const opacity = useSharedValue(1);
  const scale = useSharedValue(1);

  useEffect(() => {
    // Reduced wait time for better user experience
    const timer = setTimeout(() => {
      // First animate scale
      scale.value = withTiming(1.05, { 
        duration: 300, 
        easing: Easing.out(Easing.ease) 
      });
      
      // Then animate opacity after a small timeout
      setTimeout(() => {
        opacity.value = withTiming(0, { 
          duration: 400, 
          easing: Easing.out(Easing.ease) 
        }, () => {
          runOnJS(onAnimationComplete)();
        });
      }, 100);
    }, 1000); // Reduced wait time

    return () => clearTimeout(timer);
  }, []);

  const animatedStyle = useAnimatedStyle(() => {
    return {
      opacity: opacity.value,
      transform: [{ scale: scale.value }]
    };
  });

  // Simplified background with gradient
  return (
    <Animated.View style={[styles.container, animatedStyle]}>
      <View style={styles.solidBackground} />
      
      <View style={styles.content}>
        <AnimatedAppTitle />
      </View>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  container: {
    ...StyleSheet.absoluteFillObject,
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 999,
  },
  gradientBackground: {
    ...StyleSheet.absoluteFillObject,
  },
  solidBackground: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: Colors.background.light,
  },
  content: {
    alignItems: 'center',
    justifyContent: 'center',
  }
});

export default SplashScreen; 