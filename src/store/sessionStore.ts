import { create } from 'zustand';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { getAccessToken, clearTokens } from '../api/tokenStore';

interface SessionState {
  hasOnboarded: boolean;
  authToken: string | null;
  isLoading: boolean;
  setHasOnboarded: (completed: boolean) => Promise<void>;
  signIn: () => Promise<void>;
  signOut: () => Promise<void>;
  forceSignOut: () => Promise<void>;
  restoreSession: () => Promise<void>;
  resetOnboarding: () => Promise<void>;
}

const ONBOARDING_KEY = '@has_onboarded';

export const useSessionStore = create<SessionState>((set, _get) => ({
  hasOnboarded: false,
  authToken: null,
  isLoading: true,

  setHasOnboarded: async (completed: boolean) => {
    await AsyncStorage.setItem(ONBOARDING_KEY, JSON.stringify(completed));
    set({ hasOnboarded: completed });
  },

  signIn: async () => {
    // Check if access token exists in SecureStore
    const accessToken = await getAccessToken();
    set({ authToken: accessToken });
  },

  signOut: async () => {
    await clearTokens();
    set({ authToken: null });
  },

  /**
   * Force sign out - clears tokens and updates state immediately.
   * Used by HTTP interceptor when authentication fails.
   */
  forceSignOut: async () => {
    await clearTokens();
    set({ authToken: null });
  },

  resetOnboarding: async () => {
    await AsyncStorage.removeItem(ONBOARDING_KEY);
    set({ hasOnboarded: false });
  },

  restoreSession: async () => {
    const startTime = Date.now();
    const MIN_SPLASH_DURATION = 2000; // 2 seconds minimum, temporary

    try {
      const onboardingValue = await AsyncStorage.getItem(ONBOARDING_KEY);
      const accessToken = await getAccessToken();

      // If no token exists, skip validation
      if (!accessToken) {
        const elapsed = Date.now() - startTime;
        const remaining = Math.max(0, MIN_SPLASH_DURATION - elapsed);
        if (remaining > 0) {
          await new Promise((resolve) => setTimeout(resolve, remaining));
        }

        set({
          hasOnboarded: onboardingValue ? JSON.parse(onboardingValue) : false,
          authToken: null,
          isLoading: false,
        });
        return;
      }

      // Validate token by making a lightweight API call
      // This will trigger automatic refresh if token is expired but refresh token is valid
      try {
        const { getUserProfile } = await import('../api/endpoints/user');
        await getUserProfile();

        // Token is valid (or was refreshed automatically)
        // Re-check access token in case it was refreshed
        const validatedToken = await getAccessToken();

        const elapsed = Date.now() - startTime;
        const remaining = Math.max(0, MIN_SPLASH_DURATION - elapsed);
        if (remaining > 0) {
          await new Promise((resolve) => setTimeout(resolve, remaining));
        }

        set({
          hasOnboarded: onboardingValue ? JSON.parse(onboardingValue) : false,
          authToken: validatedToken,
          isLoading: false,
        });
      } catch (validationError) {
        // Token validation failed - clear tokens and require re-login
        // Safely log the error
        if (__DEV__) {
          console.error('Token validation failed on startup:', validationError);
        }
        await clearTokens();

        const elapsed = Date.now() - startTime;
        const remaining = Math.max(0, MIN_SPLASH_DURATION - elapsed);
        if (remaining > 0) {
          await new Promise((resolve) => setTimeout(resolve, remaining));
        }

        set({
          hasOnboarded: onboardingValue ? JSON.parse(onboardingValue) : false,
          authToken: null,
          isLoading: false,
        });
      }
    } catch (error) {
      console.error('Error restoring session:', error);
      set({
        hasOnboarded: false,
        authToken: null,
        isLoading: false,
      });
    }
  },
}));

// Export store instance for use outside React components (e.g., HTTP interceptor)
export const sessionStore = useSessionStore.getState;
