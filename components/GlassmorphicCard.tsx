import React from 'react';
import { 
  View, 
  StyleSheet, 
  ViewStyle, 
  StyleProp, 
  Platform,
  Pressable,
  PressableProps
} from 'react-native';
import { BlurView } from 'expo-blur';
import Colors from '../constants/Colors';
import Animated, { useAnimatedStyle, withTiming, useSharedValue } from 'react-native-reanimated';

interface GlassmorphicCardProps extends PressableProps {
  children: React.ReactNode;
  style?: StyleProp<ViewStyle>;
  intensity?: number;
  tint?: 'default' | 'light' | 'dark';
  animatePress?: boolean;
  variant?: 'default' | 'artistic' | 'modern';
}

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

export const GlassmorphicCard: React.FC<GlassmorphicCardProps> = ({
  children,
  style,
  intensity = 50,
  tint = 'default',
  animatePress = true,
  variant = 'default',
  onPressIn,
  onPressOut,
  ...rest
}) => {
  const scale = useSharedValue(1);
  
  const handlePressIn = (e: any) => {
    if (animatePress) {
      scale.value = withTiming(0.98, { duration: 150 });
    }
    onPressIn?.(e);
  };
  
  const handlePressOut = (e: any) => {
    if (animatePress) {
      scale.value = withTiming(1, { duration: 150 });
    }
    onPressOut?.(e);
  };
  
  const animatedStyle = useAnimatedStyle(() => {
    return {
      transform: [{ scale: scale.value }]
    };
  });
  
  // Select the appropriate style based on variant
  const cardStyle = variant === 'modern' 
    ? styles.modernContainer 
    : variant === 'artistic' 
      ? styles.artisticContainer 
      : styles.androidContainer; // Always use androidContainer to avoid BlurView issues
  
  // Use BlurView on iOS, fallback to regular styling on Android
  // Temporarily disable BlurView to avoid viewState errors
  if (false && Platform.OS === 'ios' && variant === 'default') {
    return (
      <AnimatedPressable
        style={[animatedStyle]}
        onPressIn={handlePressIn}
        onPressOut={handlePressOut}
        {...rest}
      >
        <BlurView 
          intensity={intensity} 
          tint={tint} 
          style={[styles.blurContainer, style]}
        >
          {children}
        </BlurView>
      </AnimatedPressable>
    );
  }
  
  // Android fallback or custom variants
  return (
    <AnimatedPressable
      style={[cardStyle, style, animatedStyle]}
      onPressIn={handlePressIn}
      onPressOut={handlePressOut}
      {...rest}
    >
      {children}
    </AnimatedPressable>
  );
};

const styles = StyleSheet.create({
  blurContainer: {
    overflow: 'hidden',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: Colors.glass.border,
    backgroundColor: Colors.glass.background,
    shadowColor: Colors.glass.shadow,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.15,
    shadowRadius: 12,
    elevation: 5,
  },
  androidContainer: {
    overflow: 'hidden',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: 'rgba(0, 71, 171, 0.25)', // Updated to cobalt blue
    backgroundColor: 'rgba(0, 71, 171, 0.1)', // Updated to cobalt blue
    shadowColor: 'rgba(0, 0, 0, 0.3)',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.15,
    shadowRadius: 12,
    elevation: 5,
  },
  modernContainer: {
    overflow: 'hidden',
    borderRadius: 12,
    borderWidth: 2,
    borderColor: Colors.gradient.start,
    backgroundColor: 'rgba(0, 71, 171, 0.08)', // Cobalt blue with transparency
    shadowColor: Colors.text.dark,
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.2,
    shadowRadius: 10,
    elevation: 5,
    // Modern sleek effect
    borderLeftWidth: 0,
    borderRightWidth: 0,
    borderTopWidth: 0,
  },
  artisticContainer: {
    overflow: 'hidden',
    borderRadius: 16,
    borderWidth: 1.5,
    borderColor: Colors.artistic.brass,
    backgroundColor: 'rgba(0, 31, 63, 0.08)', // Navy blue with transparency
    shadowColor: Colors.artistic.vinyl,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.25,
    shadowRadius: 12,
    elevation: 6,
    // Artistic flair
    borderTopLeftRadius: 24,
    borderBottomRightRadius: 24,
  }
});

export default GlassmorphicCard; 