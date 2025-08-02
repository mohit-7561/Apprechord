import React from 'react';
import { Slot } from 'expo-router';

// This replaces the tab layout with a simple slot that doesn't render any tab bar
export default function EmptyLayout() {
  return <Slot />;
}
