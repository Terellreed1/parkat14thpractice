import axios, { isAxiosError } from 'axios';
import { setTokens } from '../tokenStore';

const SUPABASE_AUTH_URL = 'https://ialckybbgkleiryfexlp.supabase.co/auth/v1';
const SUPABASE_API_KEY =
  'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImlhbGNreWJiZ2tsZWlyeWZleGxwIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjU0ODg0MjYsImV4cCI6MjA4MTA2NDQyNn0.FcVSUxjqPId2NBEIjs_lVj9PVWc92eJaO6bnBlT95cc';

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface LoginResponse {
  access_token: string;
  refresh_token: string;
  expires_in: number;
  token_type: string;
  user: {
    id: string;
    email: string;
    role: string;
  };
}

/**
 * Sign in with email and password.
 * Returns user data and stores tokens in SecureStore.
 */
export async function login(credentials: LoginCredentials): Promise<LoginResponse['user']> {
  try {
    const response = await axios.post<LoginResponse>(
      `${SUPABASE_AUTH_URL}/token?grant_type=password`,
      {
        email: credentials.email,
        password: credentials.password,
      },
      {
        headers: {
          'Content-Type': 'application/json',
          apikey: SUPABASE_API_KEY,
        },
      }
    );

    const { access_token, refresh_token, user } = response.data;

    // Store tokens in SecureStore
    await setTokens({
      accessToken: access_token,
      refreshToken: refresh_token,
    });

    return user;
  } catch (error) {
    if (isAxiosError(error)) {
      const errorData = error.response?.data as {
        error_description?: string;
        error?: string;
        message?: string;
      };

      // Log full error for debugging
      console.error('Login error:', {
        status: error.response?.status,
        statusText: error.response?.statusText,
        data: error.response?.data,
        message: error.message,
        url: error.config?.url,
      });

      // Handle network errors
      if (!error.response) {
        throw new Error('Network error. Please check your internet connection and try again.');
      }

      // Handle specific HTTP status codes
      if (error.response.status === 400) {
        const errorMessage =
          errorData?.error_description ||
          errorData?.error ||
          errorData?.message ||
          'Invalid email or password. Please check your credentials and try again.';
        throw new Error(errorMessage);
      }

      if (error.response.status === 401) {
        const errorMessage =
          errorData?.error_description ||
          errorData?.error ||
          errorData?.message ||
          'Invalid email or password. Please check your credentials and try again.';
        throw new Error(errorMessage);
      }

      if (error.response.status === 404) {
        throw new Error('Authentication service not found. Please contact support.');
      }

      if (error.response.status >= 500) {
        throw new Error('Server error. Please try again later.');
      }

      // Generic error message
      const errorMessage =
        errorData?.error_description ||
        errorData?.error ||
        errorData?.message ||
        error.message ||
        'Login failed. Please try again.';

      throw new Error(errorMessage);
    }
    console.error('Non-axios login error:', error);
    throw error instanceof Error ? error : new Error('Login failed. Please try again.');
  }
}
