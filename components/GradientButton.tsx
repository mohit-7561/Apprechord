import React from 'react';
import {
  StyleSheet,
  Text,
  TouchableOpacity,
  ViewStyle,
  TextStyle,
  StyleProp,
  ActivityIndicator,
  View,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withTiming,
  Easing,
} from 'react-native-reanimated';
import Colors from '../constants/Colors';
import Typography from '../constants/Typography';

interface GradientButtonProps {
  title: string;
  onPress: () => void;
  style?: StyleProp<ViewStyle>;
  textStyle?: StyleProp<TextStyle>;
  colors?: string[];
  start?: { x: number; y: number };
  end?: { x: number; y: number };
  disabled?: boolean;
  loading?: boolean;
  icon?: React.ReactNode;
  iconPosition?: 'left' | 'right';
  size?: 'small' | 'medium' | 'large';
  variant?: 'filled' | 'outlined' | 'ghost';
  rounded?: boolean;
}

const AnimatedTouchable = Animated.createAnimatedComponent(TouchableOpacity);
// Remove the AnimatedLinearGradient to avoid viewState errors
// const AnimatedLinearGradient = Animated.createAnimatedComponent(LinearGradient);

const GradientButton: React.FC<GradientButtonProps> = ({
  title,
  onPress,
  style,
  textStyle,
  colors = [Colors.gradient.start, Colors.gradient.middle, Colors.gradient.end],
  start = { x: 0, y: 0 },
  end = { x: 1, y: 1 },
  disabled = false,
  loading = false,
  icon,
  iconPosition = 'left',
  size = 'medium',
  variant = 'filled',
  rounded = false,
}) => {
  const scale = useSharedValue(1);
  const opacity = useSharedValue(1);

  const handlePressIn = () => {
    scale.value = withTiming(0.97, {
      duration: 150,
      easing: Easing.inOut(Easing.quad),
    });
    opacity.value = withTiming(0.9, {
      duration: 150,
      easing: Easing.inOut(Easing.quad),
    });
  };

  const handlePressOut = () => {
    scale.value = withTiming(1, {
      duration: 150,
      easing: Easing.inOut(Easing.quad),
    });
    opacity.value = withTiming(1, {
      duration: 150,
      easing: Easing.inOut(Easing.quad),
    });
  };

  const animatedStyle = useAnimatedStyle(() => {
    return {
      transform: [{ scale: scale.value }],
      opacity: opacity.value,
    };
  });

  // Determine button sizing
  const buttonSize = {
    small: {
      paddingVertical: 8,
      paddingHorizontal: 16,
      fontSize: Typography.fontSize.sm,
    },
    medium: {
      paddingVertical: 12,
      paddingHorizontal: 24,
      fontSize: Typography.fontSize.md,
    },
    large: {
      paddingVertical: 16,
      paddingHorizontal: 32,
      fontSize: Typography.fontSize.lg,
    },
  }[size];

  // Determine button styling based on variant
  const getButtonStyles = () => {
    switch (variant) {
      case 'outlined':
        return {
          backgroundColor: 'transparent',
          borderWidth: 1,
          borderColor: Colors.primary,
        };
      case 'ghost':
        return {
          backgroundColor: 'transparent',
          borderWidth: 0,
        };
      case 'filled':
      default:
        return {};
    }
  };

  // Determine text styling based on variant
  const getTextStyles = () => {
    switch (variant) {
      case 'outlined':
      case 'ghost':
        return {
          color: Colors.primary,
        };
      case 'filled':
      default:
        return {
          color: Colors.text.dark,
        };
    }
  };

  // Determine border radius
  const borderRadiusStyle = rounded ? { borderRadius: 50 } : { borderRadius: 12 };

  const renderContent = () => (
    <View style={styles.contentContainer}>
      {icon && iconPosition === 'left' && <View style={styles.iconLeft}>{icon}</View>}
      
      {loading ? (
        <ActivityIndicator
          size="small"
          color={variant === 'filled' ? Colors.text.dark : Colors.primary}
        />
      ) : (
        <Text
          style={[
            styles.text,
            { fontSize: buttonSize.fontSize },
            getTextStyles(),
            textStyle,
          ]}
        >
          {title}
        </Text>
      )}
      
      {icon && iconPosition === 'right' && <View style={styles.iconRight}>{icon}</View>}
    </View>
  );

  if (variant === 'filled') {
    // Use View with background color instead of LinearGradient to avoid the viewState error
    return (
      <AnimatedTouchable
        onPress={onPress}
        onPressIn={handlePressIn}
        onPressOut={handlePressOut}
        disabled={disabled || loading}
        style={[animatedStyle]}
        activeOpacity={0.9}
      >
        <View
          style={[
            styles.button,
            borderRadiusStyle,
            {
              paddingVertical: buttonSize.paddingVertical,
              paddingHorizontal: buttonSize.paddingHorizontal,
              backgroundColor: disabled ? '#CCCCCC' : Colors.primary,
            },
            style,
          ]}
        >
          {renderContent()}
        </View>
      </AnimatedTouchable>
    );
  }

  return (
    <AnimatedTouchable
      onPress={onPress}
      onPressIn={handlePressIn}
      onPressOut={handlePressOut}
      disabled={disabled || loading}
      style={[
        styles.button,
        borderRadiusStyle,
        {
          paddingVertical: buttonSize.paddingVertical,
          paddingHorizontal: buttonSize.paddingHorizontal,
        },
        getButtonStyles(),
        disabled && styles.disabledButton,
        animatedStyle,
        style,
      ]}
      activeOpacity={0.7}
    >
      {renderContent()}
    </AnimatedTouchable>
  );
};

const styles = StyleSheet.create({
  button: {
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: Colors.glass.shadow,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 4,
  },
  contentContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  text: {
    fontFamily: Typography.fontFamily.primary,
    fontWeight: '600',
    textAlign: 'center',
  },
  disabledButton: {
    backgroundColor: '#CCCCCC',
    borderColor: '#AAAAAA',
  },
  iconLeft: {
    marginRight: 8,
  },
  iconRight: {
    marginLeft: 8,
  },
});

export default GradientButton; 