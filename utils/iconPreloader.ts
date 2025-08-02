import { Ionicons } from '@expo/vector-icons';

/**
 * Preloads commonly used icons to prevent flickering when they're first rendered
 */
const preloadIcons = () => {
  // This function preloads icon font to avoid flickering
  // No need to actually load individual icons, just accessing the font property is enough
  return Ionicons.font;
};

export default preloadIcons;