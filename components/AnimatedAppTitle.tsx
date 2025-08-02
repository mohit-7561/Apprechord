import React, { useEffect } from 'react';
import { View, StyleSheet, Text, Platform } from 'react-native';
import Animated, { FadeIn } from 'react-native-reanimated';
import { Colors, Typography } from '../constants';

interface AnimatedAppTitleProps {
  onAnimationComplete?: () => void;
}

const AnimatedAppTitle: React.FC<AnimatedAppTitleProps> = ({ onAnimationComplete }) => {
  // Use capitalized text
  useEffect(() => {
    // Delay to simulate animation completion
    const timer = setTimeout(() => {
    if (onAnimationComplete) {
        onAnimationComplete();
    }
    }, 800);
    
    return () => clearTimeout(timer);
  }, [onAnimationComplete]);

  return (
    <View style={styles.container}>
      <Animated.Text 
        style={[styles.title, styles.textShadow]}
        entering={FadeIn.duration(400)}
      >
        APPRECHORD
      </Animated.Text>
      
      <Animated.Text 
        style={[styles.tagline]}
        entering={FadeIn.delay(200).duration(400)}
      >
        Rhythm. Harmony. Expression.
      </Animated.Text>
      
      {/* Artistic underline */}
      <Animated.View 
        style={styles.artisticUnderline}
        entering={FadeIn.delay(300).duration(400)}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
  },
  title: {
    fontSize: Typography.fontSize.xxxl,
    fontWeight: '700',
    color: Colors.text.light,
    fontFamily: Platform.OS === 'ios' ? 'Georgia' : 'serif',
    letterSpacing: 1,
    marginBottom: 8,
  },
  textShadow: {
    textShadowColor: Colors.artistic.vinyl,
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 2,
  },
  tagline: {
    fontSize: Typography.fontSize.md,
    fontWeight: '500',
    color: Colors.text.light,
    opacity: 0.9,
    fontStyle: 'italic',
    letterSpacing: 1,
  },
  artisticUnderline: {
    width: 180,
    height: 3,
    backgroundColor: Colors.artistic.brass,
    marginTop: 10,
    borderRadius: 2,
  }
});

export default AnimatedAppTitle; 