/**
 * Below are the colors that are used in the app. The colors are defined in the light and dark mode.
 * There are many other ways to style your app. For example, [Nativewind](https://www.nativewind.dev/), [Tamagui](https://tamagui.dev/), [unistyles](https://reactnativeunistyles.vercel.app), etc.
 */

/**
 * Color scheme for Apprechord - Professional Deep Navy & Black theme
 */

export default {
  primary: '#0047AB', // Deep cobalt blue primary
  secondary: '#001F3F', // Navy blue secondary
  accent: '#4169E1', // Royal blue accent
  
  background: {
    light: '#121212', // Rich black for light mode
    dark: '#050A30', // Deep navy for dark mode
  },
  
  text: {
    primary: '#FFFFFF', // White for primary text
    secondary: '#B8C4DB', // Light blue-gray for secondary text
    light: '#FFFFFF', // White for text on dark backgrounds
    dark: '#FFFFFF', // White for text on all backgrounds
  },
  
  ui: {
    success: '#2E8B57', // Sea green for success
    warning: '#FFA500', // Orange for warnings
    error: '#DC143C', // Crimson for errors
    info: '#0047AB', // Cobalt blue for info
  },
  
  // Gradient colors - black to navy
  gradient: {
    start: '#000000', // Pure black
    middle: '#0C1445', // Very deep navy
    end: '#0047AB', // Cobalt blue
  },
  
  // Tier colors
  tier: {
    free: '#708090', // Slate gray
    silver: '#C0C0C0', // Silver
    gold: '#FFD700', // Gold
  },
  
  // Artistic accent colors for music elements
  artistic: {
    vinyl: '#000000', // Black for vinyl records
    brass: '#FFD700', // Gold for brass instruments
    wood: '#8B4513', // Brown for wooden instruments
    graffiti1: '#0047AB', // Cobalt blue accent
    graffiti2: '#001F3F', // Navy blue accent
  },
  
  // Glassmorphism
  glass: {
    background: 'rgba(0, 71, 171, 0.1)', // Blue-tinted glass
    border: 'rgba(0, 71, 171, 0.2)', // Blue border
    shadow: 'rgba(0, 0, 0, 0.4)', // Black shadow
  }
};
