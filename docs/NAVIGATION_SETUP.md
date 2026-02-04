# Navigation Architecture Setup

This document describes the navigation architecture for the Park at 14th mobile app.

## Overview

The app uses **React Navigation** with a hierarchical navigation structure:
- **Root Navigator** (Stack) - Controls top-level navigation flow
- **Auth Stack** - Handles authentication screens
- **Main Tabs** (Bottom Tabs) - Main app navigation

## Installation

All required dependencies are installed:

```bash
npm install @react-navigation/native @react-navigation/native-stack @react-navigation/bottom-tabs @react-native-async-storage/async-storage zustand react-native-safe-area-context react-native-screens
```

## Project Structure

```
/src
  /navigation
    - RootNavigator.tsx      # Main navigation container with state-based routing
    - AuthStack.tsx          # Authentication stack (Login/SignUp)
    - MainTabs.tsx          # Bottom tab navigator for main app
  /screens
    - SplashScreen.tsx       # Initial loading screen (restores session)
    /onboarding
      - OnboardingScreen.tsx # Single onboarding screen with slide navigation
      - onboardingData.ts    # Onboarding slide data
    /auth
      - AuthScreen.tsx       # Unified auth screen (members-only login)
    /main
      - HomeScreen.tsx       # Home tab
      - ExploreScreen.tsx    # Explore tab
      - ReservationsScreen.tsx # Reservations tab
      - MembershipScreen.tsx  # Membership tab
      - ProfileScreen.tsx    # Profile tab
  /store
    - sessionStore.ts        # Zustand store for session management
  /types
    - navigation.ts          # TypeScript navigation types
```

## Navigation Flow

### App Startup Sequence

1. **App.tsx** renders `RootNavigator` wrapped in `GestureHandlerRootView`
2. **RootNavigator** initializes with `Splash` as the initial route
3. **SplashScreen**:
   - Displays premium splash screen with logo and loader
   - Calls `restoreSession()` to load state from AsyncStorage
   - Shows for minimum 2 seconds (configurable in sessionStore)
4. **RootNavigator** watches session state and automatically navigates:
   - If `!hasOnboarded` → Navigate to `OnboardingFlow`
   - If `hasOnboarded && !authToken` → Navigate to `AuthStack`
   - If `hasOnboarded && authToken` → Navigate to `MainTabs`

### First-Time User Flow

1. **SplashScreen** → **OnboardingScreen**
2. **OnboardingScreen**:
   - Displays 4 slides with swipe navigation (disabled) and pagination dots
   - Users can tap pagination dots or use "Next" button
   - On final slide, "Next" button calls `setHasOnboarded(true)`
   - Automatically navigates to **AuthStack** via RootNavigator

### Authentication Flow

1. **AuthStack** → **AuthScreen** (unified login screen)
2. **AuthScreen**:
   - Displays background video with cinematic overlays
   - Shows "Member Sign In" button (opens modal)
   - Shows "Interested in Joining?" button (opens external URL)
   - Shows "Privacy Policy" link (opens external URL)
   - Modal contains email/password form
   - On successful login:
     - Calls `signIn(token)` to save auth token
     - RootNavigator automatically navigates to **MainTabs**

### Main App (Bottom Tabs)

Five tabs available:
- **Home** - Main dashboard with events, promotions, and recommendations
- **Explore** - Browse events and experiences
- **Reservations** - View and manage reservations
- **Membership** - Membership details and perks
- **Profile** - User profile and settings

### Sign Out Flow

1. From **ProfileScreen**, user taps "Sign Out"
2. Calls `signOut()` which clears auth token from AsyncStorage
3. RootNavigator detects state change and automatically navigates to **AuthStack**

## State Management

The app uses **Zustand** for state management with persistence via **AsyncStorage**:

### Session Store State

- `hasOnboarded: boolean` - Whether user has completed onboarding
- `authToken: string | null` - Authentication token (null if not authenticated)
- `isLoading: boolean` - Loading state during session restoration

### Session Store Methods

- `restoreSession()`: 
  - Restores `hasOnboarded` and `authToken` from AsyncStorage
  - Ensures minimum 2 second splash screen display
  - Sets `isLoading: false` when complete
- `setHasOnboarded(completed: boolean)`: 
  - Saves onboarding completion to AsyncStorage
  - Updates state
- `signIn(token: string)`: 
  - Saves auth token to AsyncStorage
  - Updates state
- `signOut()`: 
  - Removes auth token from AsyncStorage
  - Sets `authToken: null`
- `resetOnboarding()`: 
  - Removes onboarding flag from AsyncStorage
  - Sets `hasOnboarded: false` (dev/testing only)

## Navigation Types

TypeScript types are defined in `/src/types/navigation.ts`:

```typescript
export type RootStackParamList = {
  Splash: undefined;
  OnboardingFlow: undefined;
  AuthStack: undefined;
  MainTabs: undefined;
};

export type AuthStackParamList = {
  Login: undefined;
  SignUp: undefined;
};

export type MainTabsParamList = {
  Home: undefined;
  Explore: undefined;
  Reservations: undefined;
  Membership: undefined;
  Profile: undefined;
};
```

## Key Features

- ✅ **TypeScript support** with full type safety
- ✅ **Persistent state** via AsyncStorage (onboarding + auth)
- ✅ **Automatic navigation** based on app state
- ✅ **State-based routing** - RootNavigator watches Zustand store
- ✅ **Clean separation** of concerns
- ✅ **Expo-friendly** - No bare workflow required
- ✅ **Premium UI** - Matching park14thmk web app design
- ✅ **Video background** - AuthScreen with auto-resume on app focus

## Navigation Behavior

### State-Based Routing

The `RootNavigator` uses a `useEffect` hook to watch the session store state:

```typescript
useEffect(() => {
  if (!isLoading && navigationRef.current) {
    if (!hasOnboarded) {
      navigationRef.current.reset({ routes: [{ name: 'OnboardingFlow' }] });
    } else if (!authToken) {
      navigationRef.current.reset({ routes: [{ name: 'AuthStack' }] });
    } else {
      navigationRef.current.reset({ routes: [{ name: 'MainTabs' }] });
    }
  }
}, [isLoading, hasOnboarded, authToken]);
```

This ensures navigation automatically updates when state changes (e.g., after login, sign out, or onboarding completion).

### Navigation Reset

The app uses `navigationRef.current.reset()` instead of `navigate()` to:
- Prevent back navigation to previous screens
- Ensure clean navigation stack
- Match expected user flow (can't go back to onboarding after completion)

## Testing the Flow

### First Run (New User)
1. Start the app
2. See **SplashScreen** (minimum 2 seconds)
3. Automatically navigate to **OnboardingScreen**
4. Navigate through 4 onboarding slides
5. On final slide, tap "Next" button
6. Automatically navigate to **AuthScreen**
7. Tap "Member Sign In" button
8. Enter email/password and submit
9. Automatically navigate to **MainTabs** (Home screen)

### Returning User (Authenticated)
1. Close and restart the app
2. See **SplashScreen** (minimum 2 seconds)
3. Automatically navigate to **MainTabs** (skipping onboarding and auth)

### Returning User (Not Authenticated)
1. Close and restart the app (after sign out)
2. See **SplashScreen** (minimum 2 seconds)
3. Automatically navigate to **AuthScreen** (skipping onboarding)

### Sign Out Flow
1. Navigate to **Profile** tab
2. Tap "Sign Out"
3. Automatically navigate to **AuthScreen**

### Reset Onboarding (Dev)
1. Call `resetOnboarding()` from sessionStore
2. Close and restart the app
3. Should see onboarding flow again

## External Links

The **AuthScreen** includes external links that open in the browser:
- **"Interested in Joining?"** → Opens `https://park14.com/membership/apply`
- **"Privacy Policy"** → Opens `https://park14.com/privacy`

When returning from external links, the video background automatically resumes playing.

## Notes

- All authentication is currently mocked (any email/password works)
- In production, replace mock authentication with real API calls
- The "Reset Onboarding" method is for development/testing only
- Navigation automatically handles state changes (e.g., sign out, login)
- Splash screen has minimum 2 second display time (configurable in `sessionStore.ts`)
- Video background in AuthScreen resumes when app returns to foreground

## Future Enhancements

- Deep linking support
- Push notification navigation
- Biometric authentication
- Remember me functionality
- Password reset flow

