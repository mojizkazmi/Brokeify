# Breakeify
A cross-platform React Native + Expo e-commerce mobile application for seamless online shopping experience.  
This project uses Expo SDK, EAS Build, and a custom app identifier with integrated payment gateways and modern UI/UX.

## Features
- Product Browsing: Browse and search through extensive product catalogs
- Shopping Cart: Add, remove, and manage items in cart with quantity controls
- Favorites/Wishlist: Save favorite products for later purchase
- User Authentication: Secure login and registration system
- Payment Integration: Multiple payment options (Stripe, PayPal, JazzCash, EasyPaisa, COD)
- Order Management: Track orders and view order history
- User Profile: Manage personal information and delivery addresses
- Contact & Support: Integrated contact forms and customer support
- Admin Panel: Complete product and order management system
- Cross-platform Support: iOS, Android, and Web via Expo
- Modern Navigation: Uses Expo Router for seamless navigation
- Responsive Design: Optimized for various screen sizes
- Real-time Updates: Live product availability and price updates

## Tech Stack
- Frontend: React Native with Expo SDK
- Navigation: Expo Router
- Backend: Node.js/Express.js
- Database: MongoDB/MySQL
- Payment Processing: Stripe, PayPal, Local Payment Gateways
- Form Handling: Formspree for contact forms
- Build System: EAS Build
- State Management: React Context/Redux Toolkit
- Styling: StyleSheet/Styled Components

## Prerequisites
- Node.js >= 18.0.0
- npm or yarn package manager
- Expo CLI & EAS CLI
- Expo Developer Account
- Android Studio (for Android development)
- Xcode (for iOS development - Mac only)

Install global dependencies:
npm install --global expo-cli eas-cli

## Installation


### 2. Install Dependencies
npm install
or
yarn install

### 3. Environment Setup
Create a .env file in the root directory:

API Configuration
DATABASE_URL=your_database_connection_string

Payment Gateway Keys
STRIPE_PUBLISHABLE_KEY=pk_test_your_stripe_key
STRIPE_SECRET_KEY=sk_test_your_stripe_secret
PAYPAL_CLIENT_ID=your_paypal_client_id

App Configuration
APP_NAME=EcomApp
APP_SLUG=ecomapp
BUNDLE_IDENTIFIER=com.yourcompany.ecomapp


## Running the Project

### Development Server
Start development server:
npx expo start

Start with additional options:
npx expo start --clear --tunnel

Start with LAN access:
npx expo start --lan

### Platform Specific Development
Run on Android:
npx expo run:android

Run on iOS (macOS only):
npx expo run:ios

Run on Web:
npx expo start --web

## Building with EAS

### 1. Initialize EAS Project
Login to Expo account:
eas login

Initialize project:
eas init --id your-project-id

### 2. Configure EAS Build
Create/update eas.json:

{
  "cli": {
    "version": ">= 5.4.0"
  },
  "build": {
    "development": {
      "developmentClient": true,
      "distribution": "internal"
    },
    "preview": {
      "distribution": "internal",
      "android": {
        "buildType": "apk"
      }
    },
    "production": {
      "android": {
        "buildType": "aab"
      }
    }
  },
  "submit": {
    "production": {
      "android": {
        "serviceAccountKeyPath": "./google-play-service-account.json",
        "track": "internal"
      },
      "ios": {
        "appleId": "your-apple-id@email.com",
        "ascAppId": "your-app-store-connect-app-id",
        "appleTeamId": "your-apple-team-id"
      }
    }
  }
}

### 3. Build Commands
Build for Android (Development):
eas build --platform android --profile development

Build for Android (Preview/Testing):
eas build --platform android --profile preview

Build for Android (Production):
eas build --platform android --profile production

Build for iOS (Development):
eas build --platform ios --profile development

Build for iOS (Production):
eas build --platform ios --profile production

Build for both platforms:
eas build --platform all --profile production

## App Store Deployment

### Google Play Store
Submit to Google Play Store:
eas submit --platform android

Submit with specific build:
eas submit --platform android --latest

### Apple App Store
Submit to Apple App Store:
eas submit --platform ios

Submit with specific build:
eas submit --platform ios --latest


## Configuration

### App Configuration (app.json)

{
  "expo": {
    "name": "EcomApp",
    "slug": "ecomapp",
    "version": "1.0.0",
    "orientation": "portrait",
    "icon": "./assets/icon.png",
    "userInterfaceStyle": "light",
    "splash": {
      "image": "./assets/splash.png",
      "resizeMode": "contain",
      "backgroundColor": "#ffffff"
    },
    "ios": {
      "supportsTablet": true,
      "bundleIdentifier": "com.yourcompany.ecomapp"
    },
    "android": {
      "adaptiveIcon": {
        "foregroundImage": "./assets/adaptive-icon.png",
        "backgroundColor": "#FFFFFF"
      },
      "package": "com.yourcompany.ecomapp"
    },
    "web": {
      "favicon": "./assets/favicon.png",
      "bundler": "metro"
    },
    "plugins": [
      "expo-router"
    ]
  }
}


