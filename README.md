# Apprechord

A mobile app connecting musicians, bands, and venues for gig opportunities and collaborations.

## Features

- **Artist Profiles**: Solo artists and bands can create profiles showcasing their skills, genre, and portfolio
- **Venue/Client Profiles**: Venues and clients can post gigs and find artists
- **Gig Marketplace**: Browse and apply for gig opportunities
- **Collaboration Hub**: Find other artists to collaborate with
- **Messaging System**: Direct communication between artists and venues
- **Booking System**: Book artists for events and gigs
- **Tiered Subscription Model**: Free, Silver, and Gold membership options

## Implementation Status

- ✅ Project setup with React Native, Expo, and TypeScript
- ✅ Constants for colors, typography, and layout
- ✅ Landing page and authentication screens (signup, login)
- ✅ Dashboard with bottom tab navigation
- ✅ Gigs listing screen
- ✅ Post creation screen
- ✅ Messages screen
- ✅ Settings screen with subscription options
- ✅ Artist profile screen
- ✅ Collaboration screen
- ✅ Booking screen
- ✅ Subscription plans screen

## Tech Stack

- React Native with Expo
- TypeScript
- Expo Router for navigation
- Ionicons for icons

## Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn
- Expo CLI

### Installation

1. Clone the repository
   ```
   git clone https://github.com/yourusername/apprechord.git
   cd apprechord
   ```

2. Install dependencies
   ```
   npm install
   ```

3. Start the development server
   ```
   npx expo start
   ```

4. Run on your device or emulator
   - Scan the QR code with Expo Go app on your device
   - Press 'a' for Android emulator
   - Press 'i' for iOS simulator

## Project Structure

- `/app` - Main application screens using Expo Router
  - `/` - Landing page
  - `/login` - Login screen
  - `/signup` - Signup flow screens
  - `/dashboard` - Main app screens after login
  - `/profile` - Artist profile screens
  - `/booking` - Booking flow screens
- `/components` - Reusable UI components (Button, Input, Card)
- `/constants` - App constants (colors, layout, typography)
- `/assets` - Static assets (images, fonts)

## Subscription Tiers

### For Artists

- **Free Tier**: Profile creation, up to 3 portfolio items, apply to 3-5 gigs/month
- **Silver Tier (₹499/month)**: Enhanced profile with portfolio, unlimited gig applications, priority in search results
- **Gold Tier (₹999/month)**: Featured profile placement, direct booking requests, commission-free bookings

### For Venues/Clients

- **Free Tier**: Profile creation, post up to 2 gigs/month
- **Silver Tier**: Post 5 gigs/month, access to verified artist filters
- **Gold Tier**: Unlimited gig postings, featured artist recommendations

## License

This project is licensed under the MIT License - see the LICENSE file for details.
