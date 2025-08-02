/**
 * Below are the colors that are used in the app. The colors are defined in the light and dark mode.
 * There are many other ways to style your app. For example, [Nativewind](https://www.nativewind.dev/), [Tamagui](https://tamagui.dev/), [unistyles](https://reactnativeunistyles.vercel.app), etc.
 */

/**
 * Color scheme for Apprechord - Professional Black & Green theme
 */

export default {
  primary: '#00FF88', // Vibrant green primary
  secondary: '#00CC6A', // Darker green secondary
  accent: '#00FF41', // Bright green accent
  
  background: {
    light: '#0A0A0A', // Dark black background
    dark: '#000000', // Pure black for dark mode
  },
  
  text: {
    primary: '#FFFFFF', // White for primary text
    secondary: '#CCCCCC', // Light gray for secondary text
    light: '#FFFFFF', // White for text on dark backgrounds
    dark: '#000000', // Black for text on light backgrounds
  },
  
  ui: {
    success: '#00FF88', // Green for success
    warning: '#FFD700', // Gold for warnings
    error: '#FF4444', // Red for errors
    info: '#00CC6A', // Green for info
  },
  
  // Gradient colors - black to green tones
  gradient: {
    start: '#000000', // Pure black
    middle: '#1A1A1A', // Dark gray
    end: '#00FF88', // Vibrant green
  },
  
  // Tier colors
  tier: {
    free: '#666666', // Gray
    silver: '#C0C0C0', // Silver
    gold: '#FFD700', // Gold
  },
  
  // Artistic accent colors for music elements
  artistic: {
    vinyl: '#111111', // Near-black for vinyl records
    brass: '#FFD700', // Gold for brass instruments
    wood: '#8B4513', // Brown for wooden instruments
    graffiti1: '#00FF88', // Green accent
    graffiti2: '#00CC6A', // Darker green accent
  },
  
  // Glassmorphism
  glass: {
    background: 'rgba(0, 255, 136, 0.1)', // Green-tinted glass
    border: 'rgba(0, 255, 136, 0.2)', // Green border
    shadow: 'rgba(0, 0, 0, 0.3)', // Dark shadow
  }
};
