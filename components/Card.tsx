import React from 'react';
import {
  View,
  StyleSheet,
  ViewProps,
  StyleProp,
  ViewStyle,
  TouchableOpacity,
  TouchableOpacityProps,
} from 'react-native';
import { Colors, Layout } from '../constants';

interface CardProps extends ViewProps {
  style?: StyleProp<ViewStyle>;
  children: React.ReactNode;
  variant?: 'default' | 'elevated' | 'outlined';
}

interface TouchableCardProps extends TouchableOpacityProps {
  style?: StyleProp<ViewStyle>;
  children: React.ReactNode;
  variant?: 'default' | 'elevated' | 'outlined';
}

export const Card: React.FC<CardProps> = ({
  style,
  children,
  variant = 'default',
  ...rest
}) => {
  const cardStyle = [
    styles.card,
    variant === 'elevated' && styles.elevatedCard,
    variant === 'outlined' && styles.outlinedCard,
    style,
  ];

  return (
    <View style={cardStyle} {...rest}>
      {children}
    </View>
  );
};

export const TouchableCard: React.FC<TouchableCardProps> = ({
  style,
  children,
  variant = 'default',
  activeOpacity = 0.7,
  ...rest
}) => {
  const cardStyle = [
    styles.card,
    variant === 'elevated' && styles.elevatedCard,
    variant === 'outlined' && styles.outlinedCard,
    style,
  ];

  return (
    <TouchableOpacity style={cardStyle} activeOpacity={activeOpacity} {...rest}>
      {children}
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: Colors.background.light,
    borderRadius: Layout.borderRadius.medium,
    padding: Layout.spacing.md,
    overflow: 'hidden',
  },
  elevatedCard: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  outlinedCard: {
    borderWidth: 1,
    borderColor: '#EEEEEE',
  },
}); 