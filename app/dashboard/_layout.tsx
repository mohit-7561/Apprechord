import React, { useState, useRef, createContext } from 'react';
import { 
  View, 
  StyleSheet, 
  Text, 
  TouchableOpacity, 
  Animated as RNAnimated, 
  Dimensions, 
  ScrollView,
  Platform,
  StatusBar,
  TextInput,
  Image
} from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import { Stack, useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { Colors, Typography, Layout } from '../../constants';
import { BlurView } from 'expo-blur';
import Animated, { 
  useAnimatedStyle, 
  withTiming, 
  useSharedValue,
  FadeIn,
  SlideInRight,
  SlideInLeft
} from 'react-native-reanimated';

const MENU_WIDTH = Dimensions.get('window').width * 0.75;
const STATUS_BAR_HEIGHT = StatusBar.currentHeight || 20;

// Create context for search functionality
export const SearchContext = createContext({
  searchQuery: '',
  setSearchQuery: (query: string) => {},
  searchVisible: false,
  toggleSearch: () => {},
});

export default function DashboardLayout() {
  const [menuVisible, setMenuVisible] = useState(false);
  const [searchVisible, setSearchVisible] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const menuAnimation = useRef(new RNAnimated.Value(0)).current;
  const router = useRouter();
  const insets = useSafeAreaInsets();

  const toggleMenu = () => {
    const toValue = menuVisible ? 0 : 1;
    RNAnimated.spring(menuAnimation, {
      toValue,
      useNativeDriver: true,
      friction: 8,
      tension: 60
    }).start();
    setMenuVisible(!menuVisible);
  };

  const toggleSearch = () => {
    setSearchVisible(!searchVisible);
    if (searchVisible) {
      setSearchQuery('');
    }
  };

  const menuTranslate = menuAnimation.interpolate({
    inputRange: [0, 1],
    outputRange: [-MENU_WIDTH, 0]
  });

  const overlayOpacity = menuAnimation.interpolate({
    inputRange: [0, 1],
    outputRange: [0, 0.5]
  });

  const navigateTo = (route: string) => {
    router.push(`/dashboard/${route}`);
    toggleMenu();
  };

  const menuItems = [
    { icon: 'home-outline' as const, label: 'Home', route: '' },
    { icon: 'musical-notes-outline' as const, label: 'Gigs', route: 'gigs' },
    { icon: 'people-outline' as const, label: 'Collaboration', route: 'collaboration' },
    { icon: 'add-circle-outline' as const, label: 'Post', route: 'post' },
    { icon: 'chatbubbles-outline' as const, label: 'Messages', route: 'messages' },
    { icon: 'star-outline' as const, label: 'Subscription', route: 'subscription' },
    { icon: 'settings-outline' as const, label: 'Settings', route: 'settings' }
  ];
  
  // Create search context value
  const searchContextValue = {
    searchQuery,
    setSearchQuery,
    searchVisible,
    toggleSearch,
  };

  // Create styles with insets
  const styles = StyleSheet.create({
    overlay: {
      ...StyleSheet.absoluteFillObject,
      zIndex: 1,
    },
    overlayBackground: {
      ...StyleSheet.absoluteFillObject,
      backgroundColor: '#000',
    },
    menu: {
      position: 'absolute',
      top: 0,
      left: 0,
      bottom: 0,
      width: MENU_WIDTH,
      zIndex: 2,
      elevation: 10,
      shadowColor: '#000',
      shadowOffset: { width: 2, height: 0 },
      shadowOpacity: 0.3,
      shadowRadius: 5,
      overflow: 'hidden',
    },
    menuGradient: {
      flex: 1,
    },
    menuContent: {
      flex: 1,
      paddingTop: Platform.OS === 'android' ? STATUS_BAR_HEIGHT + Layout.spacing.md : Layout.spacing.xl,
    },
    menuHeader: {
      padding: Layout.spacing.lg,
      borderBottomWidth: 1,
      borderBottomColor: 'rgba(0, 71, 171, 0.2)',
    },
    profileSection: {
      flexDirection: 'row',
      alignItems: 'center',
    },
    profileAvatar: {
      width: 60,
      height: 60,
      borderRadius: 30,
      backgroundColor: 'rgba(0, 71, 171, 0.1)',
      alignItems: 'center',
      justifyContent: 'center',
      marginRight: Layout.spacing.md,
    },
    profileName: {
      fontSize: Typography.fontSize.lg,
      fontWeight: '700',
      color: Colors.text.primary,
      fontFamily: Typography.fontFamily.primary,
    },
    profileType: {
      fontSize: Typography.fontSize.sm,
      color: Colors.text.secondary,
      fontFamily: Typography.fontFamily.primary,
    },
    menuItems: {
      flex: 1,
    },
    menuItem: {
      flexDirection: 'row',
      alignItems: 'center',
      padding: Layout.spacing.md,
      paddingHorizontal: Layout.spacing.lg,
      borderBottomWidth: 1,
      borderBottomColor: 'rgba(0, 71, 171, 0.1)',
    },
    menuItemText: {
      fontSize: Typography.fontSize.md,
      color: Colors.text.primary,
      marginLeft: Layout.spacing.md,
      fontFamily: Typography.fontFamily.primary,
    },
    logoutButton: {
      flexDirection: 'row',
      alignItems: 'center',
      padding: Layout.spacing.lg,
      borderTopWidth: 1,
      borderTopColor: 'rgba(0, 71, 171, 0.2)',
    },
    logoutText: {
      fontSize: Typography.fontSize.md,
      color: Colors.ui.error,
      marginLeft: Layout.spacing.md,
      fontFamily: Typography.fontFamily.primary,
    },
    header: {
      backgroundColor: Colors.background.light,
      borderBottomWidth: 1,
      borderBottomColor: 'rgba(0, 0, 0, 0.05)',
      paddingTop: Platform.OS === 'android' ? STATUS_BAR_HEIGHT : 0,
    },
    headerBlur: {
      borderBottomWidth: 1,
      borderBottomColor: 'rgba(0, 0, 0, 0.05)',
      backgroundColor: Colors.background.light,
    },
    headerContent: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'flex-start',
      paddingHorizontal: Layout.spacing.md,
      paddingVertical: Layout.spacing.md,
      paddingTop: Platform.OS === 'ios' ? Layout.spacing.lg : Layout.spacing.lg,
      height: Platform.OS === 'ios' ? 70 : 60,
      position: 'relative',
      backgroundColor: 'transparent',
    },
    menuButton: {
      padding: Layout.spacing.xs,
      width: 44,
      height: 44,
      justifyContent: 'center',
      alignItems: 'center',
      zIndex: 1,
    },
    hamburgerIconContainer: {
      backgroundColor: 'rgba(0, 71, 171, 0.1)',
      borderRadius: 8,
      padding: 6,
    },
    headerTitle: {
      fontSize: Typography.fontSize.lg,
      fontWeight: '700',
      color: Colors.text.primary,
      fontFamily: Typography.fontFamily.primary,
      position: 'absolute',
      left: 0,
      right: 0,
      textAlign: 'center',
      zIndex: 0,
    },
    rightButtons: {
      flexDirection: 'row',
      position: 'absolute',
      right: Layout.spacing.md,
      zIndex: 1,
    },
    iconButton: {
      padding: Layout.spacing.xs,
      marginLeft: Layout.spacing.sm,
      width: 40,
      height: 40,
      justifyContent: 'center',
      alignItems: 'center',
      borderRadius: 20,
      backgroundColor: 'rgba(0, 71, 171, 0.1)', // Add background color to fix iOS white background issue
    },
    mainContainer: {
      flex: 1,
      backgroundColor: Colors.background.light,
    },
    searchContainer: {
      paddingHorizontal: Layout.spacing.md,
      paddingBottom: Layout.spacing.md,
      backgroundColor: 'transparent',
    },
    searchInputContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      backgroundColor: 'rgba(160, 82, 45, 0.05)',
      borderRadius: Layout.borderRadius.medium,
      paddingHorizontal: Layout.spacing.md,
      paddingVertical: Layout.spacing.sm,
      borderWidth: 1,
      borderColor: 'rgba(160, 82, 45, 0.1)',
    },
    searchInput: {
      flex: 1,
      marginLeft: Layout.spacing.sm,
      fontSize: Typography.fontSize.md,
      paddingVertical: Platform.OS === 'ios' ? 8 : 4,
      fontFamily: Typography.fontFamily.primary,
      color: Colors.text.primary,
    },
    headerBackground: {
      backgroundColor: Colors.gradient.start,
      height: 90,
      position: 'absolute',
      top: 0,
      left: 0,
      right: 0,
      zIndex: 0,
    },
  });

  // HeaderContent component inside the main component
  const HeaderContent = ({
    title,
    toggleMenu,
    showSearchAndFilter,
    searchVisible,
    toggleSearch,
    searchQuery,
    setSearchQuery
  }: {
    title: string;
    toggleMenu: () => void;
    showSearchAndFilter: boolean;
    searchVisible: boolean;
    toggleSearch: () => void;
    searchQuery: string;
    setSearchQuery: (query: string) => void;
  }) => {
    const router = useRouter();

    return (
      <>
        <View style={styles.headerContent}>
          <TouchableOpacity 
            onPress={toggleMenu} 
            style={styles.menuButton}
            hitSlop={{ top: 15, bottom: 15, left: 15, right: 15 }}
          >
            <View style={styles.hamburgerIconContainer}>
              <Ionicons name="menu" size={28} color="#0047AB" />
            </View>
          </TouchableOpacity>
          <Text style={styles.headerTitle}>{title}</Text>
          <View style={styles.rightButtons}>
            {showSearchAndFilter && (
              <TouchableOpacity 
                style={styles.iconButton}
                onPress={toggleSearch}
              >
                <Ionicons 
                  name={searchVisible ? "close" : "search"} 
                  size={24} 
                  color={Colors.text.primary} 
                />
              </TouchableOpacity>
            )}
            <TouchableOpacity 
              style={styles.iconButton}
              onPress={() => router.push('/dashboard/notifications')}
            >
              <Ionicons name="notifications-outline" size={24} color={Colors.text.primary} />
            </TouchableOpacity>
            <TouchableOpacity 
              style={styles.iconButton}
              onPress={() => router.push('/dashboard/settings')}
            >
              <Ionicons name="person-circle-outline" size={24} color={Colors.text.primary} />
            </TouchableOpacity>
          </View>
        </View>
        
        {/* Search bar that appears when search is toggled */}
        {searchVisible && showSearchAndFilter && (
          <Animated.View 
            style={styles.searchContainer}
            entering={FadeIn.duration(200)}
          >
            <View style={styles.searchInputContainer}>
              <Ionicons name="search" size={20} color={Colors.text.secondary} />
              <TextInput
                style={styles.searchInput}
                placeholder={`Search ${title.toLowerCase()}...`}
                value={searchQuery}
                onChangeText={setSearchQuery}
                autoFocus={true}
                placeholderTextColor={Colors.text.secondary}
              />
              {searchQuery.length > 0 && (
                <TouchableOpacity onPress={() => setSearchQuery('')}>
                  <Ionicons name="close-circle" size={20} color={Colors.text.secondary} />
                </TouchableOpacity>
              )}
            </View>
          </Animated.View>
        )}
      </>
    );
  };

  return (
    <SearchContext.Provider value={searchContextValue}>
      <StatusBar barStyle="light-content" backgroundColor={Colors.background.light} translucent={Platform.OS === 'android'} />
      
      {/* Overlay when menu is open */}
      {menuVisible && (
        <TouchableOpacity
          style={styles.overlay}
          activeOpacity={1}
          onPress={toggleMenu}
        >
          <RNAnimated.View 
            style={[
              styles.overlayBackground, 
              { opacity: overlayOpacity }
            ]} 
          />
        </TouchableOpacity>
      )}

      {/* Sliding menu */}
      <RNAnimated.View 
        style={[
          styles.menu,
          { transform: [{ translateX: menuTranslate }] }
        ]}
      >
        <View
          style={[
            styles.menuGradient,
            { 
              backgroundColor: Colors.background.light,
            }
          ]}
        >
          <SafeAreaView 
            style={styles.menuContent}
            edges={['right', 'left', 'bottom']}
          >
            <View style={styles.menuHeader}>
              <View style={styles.profileSection}>
                <View style={styles.profileAvatar}>
                  <Ionicons name="person" size={40} color="#FFFFFF" />
                </View>
                <View>
                  <Text style={styles.profileName}>John Doe</Text>
                  <Text style={styles.profileType}>Solo Artist</Text>
                </View>
              </View>
            </View>

            <ScrollView style={styles.menuItems}>
              {menuItems.map((item, index) => (
                <Animated.View
                  key={index}
                  entering={SlideInLeft.delay(index * 50).springify()}
                >
                  <TouchableOpacity
                    style={styles.menuItem}
                    onPress={() => navigateTo(item.route)}
                  >
                    <Ionicons name={item.icon} size={24} color={Colors.text.light} />
                    <Text style={styles.menuItemText}>{item.label}</Text>
                  </TouchableOpacity>
                </Animated.View>
              ))}
            </ScrollView>

            <TouchableOpacity 
              style={styles.logoutButton}
              onPress={() => router.replace('/')}
            >
              <Ionicons name="log-out-outline" size={24} color={Colors.ui.error} />
              <Text style={styles.logoutText}>Logout</Text>
            </TouchableOpacity>
          </SafeAreaView>
        </View>
      </RNAnimated.View>

      {/* Main content */}
      <SafeAreaView 
        style={styles.mainContainer}
        edges={['right', 'left', 'bottom']}
      >
        <Stack
          screenOptions={{
            headerShown: true,
            header: (props) => {
              const title = props.route.name === 'index' 
                ? 'Dashboard' 
                : props.route.name === 'collaboration'
                ? ''
                : props.route.name.charAt(0).toUpperCase() + props.route.name.slice(1);
              
              const currentRoute = props.route.name;
              const showSearchAndFilter = currentRoute !== 'index'; // Don't show search on dashboard screen
              
              return (
                <View style={{ backgroundColor: Colors.background.light }}>
                  {Platform.OS === 'ios' ? (
                    <View style={[styles.headerBlur, { backgroundColor: Colors.background.light, paddingTop: insets.top }]}>
                      <HeaderContent 
                        title={title} 
                        toggleMenu={toggleMenu} 
                        showSearchAndFilter={showSearchAndFilter}
                        searchVisible={searchVisible}
                        toggleSearch={toggleSearch}
                        searchQuery={searchQuery}
                        setSearchQuery={setSearchQuery}
                      />
                    </View>
                  ) : (
                    <View style={styles.header}>
                      <HeaderContent 
                        title={title} 
                        toggleMenu={toggleMenu} 
                        showSearchAndFilter={showSearchAndFilter}
                        searchVisible={searchVisible}
                        toggleSearch={toggleSearch}
                        searchQuery={searchQuery}
                        setSearchQuery={setSearchQuery}
                      />
                    </View>
                  )}
                </View>
              );
            }
          }}
        >
          <Stack.Screen name="index" />
          <Stack.Screen name="gigs" />
          <Stack.Screen name="collaboration" />
          <Stack.Screen name="post" />
          <Stack.Screen name="messages" />
          <Stack.Screen name="subscription" />
          <Stack.Screen name="settings" />
        </Stack>
      </SafeAreaView>
    </SearchContext.Provider>
  );
} 