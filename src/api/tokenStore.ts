import * as SecureStore from 'expo-secure-store';

// SecureStore keys must contain only alphanumeric characters, ".", "-", and "_"
const ACCESS_TOKEN_KEY = 'park14th_api_access_token';
const REFRESH_TOKEN_KEY = 'park14th_api_refresh_token';

/**
 * Get the stored access token.
 *
 * Uses SecureStore which provides secure storage using:
 * - Keychain on iOS
 * - Keystore on Android
 */
export async function getAccessToken(): Promise<string | null> {
  try {
    return await SecureStore.getItemAsync(ACCESS_TOKEN_KEY);
  } catch (error) {
    console.error('Error getting access token:', error);
    return null;
  }
}

/**
 * Get the stored refresh token.
 *
 * Uses SecureStore which provides secure storage using:
 * - Keychain on iOS
 * - Keystore on Android
 */
export async function getRefreshToken(): Promise<string | null> {
  try {
    return await SecureStore.getItemAsync(REFRESH_TOKEN_KEY);
  } catch (error) {
    console.error('Error getting refresh token:', error);
    return null;
  }
}

/**
 * Store both access and refresh tokens.
 *
 * Uses SecureStore which provides secure storage using:
 * - Keychain on iOS
 * - Keystore on Android
 */
export async function setTokens(tokens: {
  accessToken: string;
  refreshToken: string;
}): Promise<void> {
  try {
    await Promise.all([
      SecureStore.setItemAsync(ACCESS_TOKEN_KEY, tokens.accessToken),
      SecureStore.setItemAsync(REFRESH_TOKEN_KEY, tokens.refreshToken),
    ]);
  } catch (error) {
    console.error('Error setting tokens:', error);
    throw error;
  }
}

/**
 * Clear both access and refresh tokens.
 *
 * Uses SecureStore which provides secure storage using:
 * - Keychain on iOS
 * - Keystore on Android
 */
export async function clearTokens(): Promise<void> {
  try {
    await Promise.all([
      SecureStore.deleteItemAsync(ACCESS_TOKEN_KEY),
      SecureStore.deleteItemAsync(REFRESH_TOKEN_KEY),
    ]);
  } catch (error) {
    console.error('Error clearing tokens:', error);
    // Don't throw - best effort cleanup
  }
}
