import React, { useState } from 'react';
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
import GlassmorphicCard from '../../components/GlassmorphicCard';
import GradientButton from '../../components/GradientButton';
import Animated, { FadeInDown, FadeIn, SlideInRight } from 'react-native-reanimated';
import { LinearGradient } from 'expo-linear-gradient';

const { width } = Dimensions.get('window');

// Define types
interface Plan {
  id: string;
  name: string;
  price: string;
  period: string;
  description: string;
  features: Feature[];
  buttonText: string;
  recommended: boolean;
  disabled: boolean;
  color: string;
  icon: keyof typeof Ionicons.glyphMap;
}

interface Feature {
  name: string;
  included: boolean | string;
}

export default function SubscriptionScreen() {
  const router = useRouter();
  const [selectedPlanId, setSelectedPlanId] = useState<string>('free');
  const [viewMode, setViewMode] = useState<'cards' | 'comparison'>('cards');
  
  // Features for comparison
  const featureCategories = [
    { name: 'Profile Features', features: ['Basic Profile', 'Enhanced Portfolio', 'Featured Placement'] },
    { name: 'Gig Access', features: ['Browse Gigs', 'Apply to Gigs', 'Priority in Search'] },
    { name: 'Communication', features: ['Basic Messaging', 'Advanced Messaging', 'Direct Booking'] },
    { name: 'Additional Benefits', features: ['Analytics', 'Verified Badge', 'Commission-free Bookings'] },
  ];
  
  // Subscription plan data
  const plans: Plan[] = [
    {
      id: 'free',
      name: 'Free',
      price: '₹0',
      period: 'forever',
      description: 'Basic features to get started',
      color: Colors.tier.free,
      icon: 'musical-note',
      features: [
        { name: 'Basic Profile', included: true },
        { name: 'Enhanced Portfolio', included: false },
        { name: 'Featured Placement', included: false },
        { name: 'Browse Gigs', included: true },
        { name: 'Apply to Gigs', included: '5/month' },
        { name: 'Priority in Search', included: false },
        { name: 'Basic Messaging', included: true },
        { name: 'Advanced Messaging', included: false },
        { name: 'Direct Booking', included: false },
        { name: 'Analytics', included: false },
        { name: 'Verified Badge', included: false },
        { name: 'Commission-free Bookings', included: false },
      ],
      buttonText: 'Current Plan',
      recommended: false,
      disabled: true,
    },
    {
      id: 'silver',
      name: 'Silver',
      price: '₹499',
      period: 'per month',
      description: 'Perfect for regular performers',
      color: Colors.tier.silver,
      icon: 'star-half',
      features: [
        { name: 'Basic Profile', included: true },
        { name: 'Enhanced Portfolio', included: true },
        { name: 'Featured Placement', included: false },
        { name: 'Browse Gigs', included: true },
        { name: 'Apply to Gigs', included: 'Unlimited' },
        { name: 'Priority in Search', included: true },
        { name: 'Basic Messaging', included: true },
        { name: 'Advanced Messaging', included: true },
        { name: 'Direct Booking', included: false },
        { name: 'Analytics', included: true },
        { name: 'Verified Badge', included: true },
        { name: 'Commission-free Bookings', included: false },
      ],
      buttonText: 'Upgrade to Silver',
      recommended: true,
      disabled: false,
    },
    {
      id: 'gold',
      name: 'Gold',
      price: '₹999',
      period: 'per month',
      description: 'For professional musicians',
      color: Colors.tier.gold,
      icon: 'star',
      features: [
        { name: 'Basic Profile', included: true },
        { name: 'Enhanced Portfolio', included: true },
        { name: 'Featured Placement', included: true },
        { name: 'Browse Gigs', included: true },
        { name: 'Apply to Gigs', included: 'Unlimited' },
        { name: 'Priority in Search', included: true },
        { name: 'Basic Messaging', included: true },
        { name: 'Advanced Messaging', included: true },
        { name: 'Direct Booking', included: true },
        { name: 'Analytics', included: true },
        { name: 'Verified Badge', included: true },
        { name: 'Commission-free Bookings', included: true },
      ],
      buttonText: 'Upgrade to Gold',
      recommended: false,
      disabled: false,
    },
  ];

  const handleUpgrade = (planId: string) => {
    // In a real app, this would navigate to a payment screen
    console.log(`Upgrading to ${planId} plan`);
    setSelectedPlanId(planId);
  };

  const renderFeatureValue = (value: boolean | string) => {
    if (typeof value === 'boolean') {
      return value ? (
        <Ionicons name="checkmark-circle" size={20} color={Colors.ui.success} />
      ) : (
        <Ionicons name="close-circle" size={20} color={Colors.text.secondary} />
      );
    }
    return <Text style={styles.featureValueText}>{value}</Text>;
  };

  // Render feature comparison table
  const renderComparisonTable = () => {
    return (
      <Animated.View 
        style={styles.comparisonContainer}
        entering={FadeIn.duration(500)}
      >
        <View style={styles.tableHeader}>
          <View style={styles.featureNameColumn}>
            <Text style={styles.featureHeaderText}>Features</Text>
          </View>
          {plans.map((plan) => (
            <View key={plan.id} style={styles.planColumn}>
              <View 
                style={[
                  styles.planHeaderBadge, 
                  { backgroundColor: plan.color }
                ]}
              >
                <Ionicons name={plan.icon} size={16} color="#FFF" />
              </View>
              <Text style={styles.planColumnText}>{plan.name}</Text>
            </View>
          ))}
        </View>

        {featureCategories.map((category, categoryIndex) => (
          <View key={categoryIndex}>
            <View style={styles.categoryHeader}>
              <Text style={styles.categoryText}>{category.name}</Text>
            </View>
            
            {category.features.map((featureName, featureIndex) => {
              const feature = plans[0].features.find(f => f.name === featureName);
              if (!feature) return null;
              
              return (
                <View key={featureIndex} style={styles.featureRow}>
                  <View style={styles.featureNameColumn}>
                    <Text style={styles.featureText}>{featureName}</Text>
                  </View>
                  {plans.map((plan) => {
                    const planFeature = plan.features.find(f => f.name === featureName);
                    return (
                      <View key={plan.id} style={styles.planColumn}>
                        {renderFeatureValue(planFeature?.included || false)}
                      </View>
                    );
                  })}
                </View>
              );
            })}
          </View>
        ))}
        
        <Animated.View 
          style={styles.infoContainer}
          entering={FadeIn.delay(300).duration(500)}
        >
          <Ionicons name="information-circle" size={20} color={Colors.text.secondary} />
          <Text style={styles.infoText}>
            You can cancel or change your subscription at any time from the settings menu.
            All subscriptions auto-renew until canceled.
          </Text>
        </Animated.View>
      </Animated.View>
    );
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <LinearGradient
          colors={[Colors.gradient.start, Colors.gradient.middle]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 0 }}
          style={styles.headerGradient}
        >
          <Animated.Text 
            style={styles.headerTitle}
            entering={FadeIn.duration(800)}
          >
            Subscription Plans
          </Animated.Text>
          <Animated.Text 
            style={styles.headerSubtitle}
            entering={FadeIn.delay(200).duration(800)}
          >
            Unlock your full musical potential
          </Animated.Text>
        </LinearGradient>
      </View>

      <View style={styles.viewToggle}>
        <TouchableOpacity 
          style={[
            styles.viewToggleButton, 
            viewMode === 'cards' && styles.viewToggleButtonActive
          ]}
          onPress={() => setViewMode('cards')}
        >
          <Ionicons 
            name="grid" 
            size={18} 
            color={viewMode === 'cards' ? Colors.primary : Colors.text.secondary} 
          />
          <Text 
            style={[
              styles.viewToggleText, 
              viewMode === 'cards' && styles.viewToggleTextActive
            ]}
          >
            Cards
          </Text>
        </TouchableOpacity>
        <TouchableOpacity 
          style={[
            styles.viewToggleButton, 
            viewMode === 'comparison' && styles.viewToggleButtonActive
          ]}
          onPress={() => setViewMode('comparison')}
        >
          <Ionicons 
            name="list" 
            size={18} 
            color={viewMode === 'comparison' ? Colors.primary : Colors.text.secondary} 
          />
          <Text 
            style={[
              styles.viewToggleText, 
              viewMode === 'comparison' && styles.viewToggleTextActive
            ]}
          >
            Compare
          </Text>
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.content} contentContainerStyle={styles.contentContainer}>
        {viewMode === 'cards' ? (
          <>
            <View style={styles.plansContainer}>
              {plans.map((plan, index) => (
                <Animated.View
                  key={plan.id}
                  entering={FadeInDown.delay(300 + index * 200).springify()}
                  style={styles.planCardWrapper}
                >
                  {plan.recommended && (
                    <View style={styles.recommendedBadgeContainer}>
                      <LinearGradient
                        colors={[Colors.gradient.start, Colors.gradient.end]}
                        start={{ x: 0, y: 0 }}
                        end={{ x: 1, y: 0 }}
                        style={styles.recommendedBadge}
                      >
                        <Text style={styles.recommendedText}>Recommended</Text>
                      </LinearGradient>
                    </View>
                  )}
                  <View style={plan.id === 'free' ? styles.freeCardWrapper : null}>
                    <GlassmorphicCard 
                      variant={plan.id === 'free' ? 'modern' : 'default'}
                      style={[
                        styles.planCard,
                        plan.id === 'free' && { 
                          borderColor: Colors.primary, 
                          borderWidth: 2,
                          backgroundColor: 'rgba(10, 10, 10, 0.98)', // Dark background
                        },
                        plan.id === 'gold' && { borderColor: Colors.tier.gold, borderWidth: 2 },
                        plan.recommended && styles.recommendedCard,
                        selectedPlanId === plan.id && {
                          borderColor: Colors.gradient.end,
                          borderWidth: 3,
                          shadowColor: Colors.primary,
                          shadowOffset: { width: 0, height: 4 },
                          shadowOpacity: 0.3,
                          shadowRadius: 5,
                          elevation: 5,
                        },
                      ]}
                      onPress={() => setSelectedPlanId(plan.id)}
                    >
                    <View style={styles.planIconContainer}>
                      <View style={[styles.planIcon, { backgroundColor: plan.color }]}>
                        <Ionicons name={plan.icon} size={24} color="#FFFFFF" />
                      </View>
                    </View>
                    
                    <View style={styles.planHeader}>
                      <Text style={styles.planName}>{plan.name}</Text>
                      <View style={styles.priceContainer}>
                        <Text style={styles.planPrice}>{plan.price}</Text>
                        <Text style={styles.planPeriod}>/{plan.period}</Text>
                      </View>
                    </View>
                    
                    <Text style={styles.planDescription}>{plan.description}</Text>
                    
                    <View style={styles.featuresContainer}>
                      {plan.features.slice(0, 5).map((feature, featureIndex) => {
                        if (typeof feature.included !== 'boolean' || feature.included) {
                          return (
                            <View key={featureIndex} style={styles.featureItem}>
                              <Ionicons 
                                name="checkmark-circle" 
                                size={20} 
                                color={Colors.ui.success} 
                              />
                              <Text style={styles.featureText}>
                                {feature.name}
                                {typeof feature.included === 'string' && ` (${feature.included})`}
                              </Text>
                            </View>
                          );
                        }
                        return null;
                      })}
                    </View>
                    
                    <GradientButton 
                      title={plan.buttonText}
                      onPress={() => handleUpgrade(plan.id)}
                      disabled={plan.disabled}
                      variant={plan.disabled ? 'filled' : 'filled'}
                      rounded={true}
                      style={[
                        styles.planButton,
                        plan.disabled && { backgroundColor: 'rgba(0, 255, 136, 0.2)' }
                      ]}
                      textStyle={plan.disabled ? { color: Colors.text.primary } : undefined}
                      colors={
                        selectedPlanId === plan.id ? 
                        [Colors.gradient.start, Colors.gradient.end] : 
                        plan.recommended ? 
                        [Colors.gradient.start, Colors.gradient.middle, Colors.gradient.end] : 
                        [plan.color, plan.color]
                      }
                    />
                  </GlassmorphicCard>
                  </View>
                </Animated.View>
              ))}
            </View>
            
            <Animated.View 
              style={[styles.infoContainer, styles.cardsInfoContainer]}
              entering={FadeIn.delay(1000).duration(800)}
            >
              <Ionicons name="information-circle" size={20} color={Colors.text.secondary} />
              <Text style={styles.infoText}>
                You can cancel or change your subscription at any time from the settings menu.
                All subscriptions auto-renew until canceled.
              </Text>
            </Animated.View>
          </>
        ) : (
          renderComparisonTable()
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background.light,
  },
  header: {
    width: '100%',
    overflow: 'hidden',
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
    fontFamily: Typography.fontFamily.primary,
    marginBottom: Layout.spacing.xs,
  },
  headerSubtitle: {
    fontSize: Typography.fontSize.md,
    fontWeight: '500',
    color: Colors.text.light,
    opacity: 0.9,
    fontFamily: Typography.fontFamily.primary,
  },
  viewToggle: {
    flexDirection: 'row',
    justifyContent: 'center',
    paddingVertical: Layout.spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(0,0,0,0.05)',
  },
  viewToggleButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: Layout.spacing.xs,
    paddingHorizontal: Layout.spacing.md,
    marginHorizontal: Layout.spacing.xs,
    borderRadius: Layout.borderRadius.pill,
  },
  viewToggleButtonActive: {
    backgroundColor: 'rgba(0, 112, 243, 0.1)', // Changed from brown to blue
  },
  viewToggleText: {
    marginLeft: Layout.spacing.xs,
    fontSize: Typography.fontSize.sm,
    color: Colors.text.secondary,
    fontFamily: Typography.fontFamily.primary,
  },
  viewToggleTextActive: {
    color: Colors.primary,
    fontWeight: '600',
  },
  content: {
    flex: 1,
    padding: Layout.spacing.lg,
  },
  contentContainer: {
    paddingBottom: Layout.spacing.xl * 2, // Extra padding at the bottom
  },
  plansContainer: {
    marginBottom: Layout.spacing.lg,
  },
  planCardWrapper: {
    marginBottom: Layout.spacing.xl, // Increased space between cards
    position: 'relative',
    paddingTop: 15, // Add padding to accommodate the badge
  },
  planCard: {
    padding: Layout.spacing.lg,
    position: 'relative',
    borderWidth: 1, // Add default border to all cards
    borderColor: 'rgba(0,0,0,0.05)', // Light border for all cards
  },
  freePlanCard: {
    borderColor: Colors.primary,
    borderWidth: 2,
  },
  recommendedCard: {
    borderColor: Colors.primary,
    borderWidth: 2,
  },
  selectedCard: {
    borderColor: Colors.gradient.end,
    borderWidth: 2,
  },
  recommendedBadgeContainer: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    alignItems: 'center',
    zIndex: 10,
  },
  recommendedBadge: {
    paddingHorizontal: Layout.spacing.md,
    paddingVertical: Layout.spacing.xs,
    borderRadius: Layout.borderRadius.pill,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 3,
  },
  recommendedText: {
    color: Colors.text.light,
    fontSize: Typography.fontSize.xs,
    fontWeight: '700',
    fontFamily: Typography.fontFamily.primary,
  },
  planIconContainer: {
    alignItems: 'center',
    marginBottom: Layout.spacing.md,
    marginTop: Layout.spacing.sm, // Add margin top to account for recommended badge
  },
  planIcon: {
    width: 50,
    height: 50,
    borderRadius: 25,
    justifyContent: 'center',
    alignItems: 'center',
  },
  planHeader: {
    marginBottom: Layout.spacing.md,
    alignItems: 'center',
  },
  planName: {
    fontSize: Typography.fontSize.xl,
    fontWeight: '700',
    color: Colors.text.primary,
    marginBottom: Layout.spacing.xs,
    fontFamily: Typography.fontFamily.primary,
  },
  priceContainer: {
    flexDirection: 'row',
    alignItems: 'flex-end',
  },
  planPrice: {
    fontSize: Typography.fontSize.xxl,
    fontWeight: '700',
    color: Colors.primary,
    fontFamily: Typography.fontFamily.primary,
  },
  planPeriod: {
    fontSize: Typography.fontSize.sm,
    color: Colors.text.secondary,
    marginBottom: 4,
    marginLeft: 2,
    fontFamily: Typography.fontFamily.primary,
  },
  planDescription: {
    fontSize: Typography.fontSize.md,
    color: Colors.text.secondary,
    marginBottom: Layout.spacing.md,
    fontFamily: Typography.fontFamily.primary,
    textAlign: 'center',
  },
  featuresContainer: {
    marginBottom: Layout.spacing.lg,
  },
  featureItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: Layout.spacing.sm,
  },
  featureText: {
    fontSize: Typography.fontSize.md,
    color: Colors.text.primary,
    marginLeft: Layout.spacing.sm,
    fontFamily: Typography.fontFamily.primary,
  },
  featureValueText: {
    fontSize: Typography.fontSize.sm,
    color: Colors.primary,
    fontWeight: '600',
    fontFamily: Typography.fontFamily.primary,
  },
  planButton: {
    width: '100%',
  },
  cardsInfoContainer: {
    marginBottom: Layout.spacing.xl, // Extra margin for cards view
  },
  infoContainer: {
    flexDirection: 'row',
    backgroundColor: 'rgba(0, 112, 243, 0.05)', // Changed from brown to blue
    padding: Layout.spacing.md,
    borderRadius: Layout.borderRadius.medium,
    marginTop: Layout.spacing.md,
  },
  infoText: {
    fontSize: Typography.fontSize.sm,
    color: Colors.text.secondary,
    marginLeft: Layout.spacing.sm,
    flex: 1,
    fontFamily: Typography.fontFamily.primary,
  },
  comparisonContainer: {
    marginBottom: Layout.spacing.lg,
  },
  tableHeader: {
    flexDirection: 'row',
    paddingVertical: Layout.spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(0,0,0,0.05)',
  },
  featureNameColumn: {
    flex: 1.5,
    paddingRight: Layout.spacing.sm,
  },
  planColumn: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  planHeaderBadge: {
    width: 28,
    height: 28,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: Layout.spacing.xs,
  },
  planColumnText: {
    fontSize: Typography.fontSize.sm,
    fontWeight: '600',
    color: Colors.text.primary,
    fontFamily: Typography.fontFamily.primary,
  },
  featureHeaderText: {
    fontSize: Typography.fontSize.sm,
    fontWeight: '600',
    color: Colors.text.secondary,
    fontFamily: Typography.fontFamily.primary,
  },
  categoryHeader: {
    paddingVertical: Layout.spacing.sm,
    marginTop: Layout.spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(0,0,0,0.05)',
  },
  categoryText: {
    fontSize: Typography.fontSize.md,
    fontWeight: '600',
    color: Colors.primary,
    fontFamily: Typography.fontFamily.primary,
  },
  featureRow: {
    flexDirection: 'row',
    paddingVertical: Layout.spacing.sm,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(0,0,0,0.02)',
  },
  freeCardWrapper: {
    backgroundColor: 'rgba(20, 20, 20, 0.95)',
    borderRadius: 16,
    padding: 2,
  },
}); 