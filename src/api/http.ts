import axios, {
  isAxiosError,
  AxiosError,
  AxiosInstance,
  AxiosRequestConfig,
  InternalAxiosRequestConfig,
} from 'axios';
import { ApiError } from '@/src/api/types';
import { getAccessToken, getRefreshToken, setTokens, clearTokens } from '@/src/api/tokenStore';
import { sessionStore } from '@/src/store/sessionStore';

const REFRESH_ENDPOINT =
  'https://ialckybbgkleiryfexlp.supabase.co/auth/v1/token?grant_type=refresh_token';
const SUPABASE_API_KEY =
  'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImlhbGNreWJiZ2tsZWlyeWZleGxwIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjU0ODg0MjYsImV4cCI6MjA4MTA2NDQyNn0.FcVSUxjqPId2NBEIjs_lVj9PVWc92eJaO6bnBlT95cc';

// Refresh concurrency control
let isRefreshing = false;
let refreshSubscribers: {
  resolve: (value: string) => void;
  reject: (error: ApiError) => void;
}[] = [];

/**
 * Add a subscriber to the refresh queue.
 * When refresh completes, all subscribers will be notified.
 */
function subscribeTokenRefresh(
  resolve: (value: string) => void,
  reject: (error: ApiError) => void
): void {
  refreshSubscribers.push({ resolve, reject });
}

/**
 * Notify all subscribers that refresh has completed.
 */
function onTokenRefreshed(token: string | null, error?: ApiError): void {
  refreshSubscribers.forEach((subscriber) => {
    if (error) {
      subscriber.reject(error);
    } else if (token) {
      subscriber.resolve(token);
    }
  });
  refreshSubscribers = [];
}

/**
 * Attempt to refresh the access token using the refresh token.
 */
async function refreshAccessToken(): Promise<string> {
  const refreshToken = await getRefreshToken();

  if (!refreshToken) {
    await clearTokens();
    const error: ApiError = {
      message: 'Refresh token not found',
      isNetworkError: false,
      isAuthError: true,
    };
    throw error;
  }

  try {
    // Supabase Auth expects form-encoded data
    const formData = `grant_type=refresh_token&refresh_token=${encodeURIComponent(refreshToken)}`;

    const response = await axios.post<{
      access_token: string;
      refresh_token: string;
      expires_in: number;
    }>(REFRESH_ENDPOINT, formData, {
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded',
        apikey: SUPABASE_API_KEY,
      },
    });

    const { access_token, refresh_token } = response.data;

    await setTokens({
      accessToken: access_token,
      refreshToken: refresh_token,
    });

    return access_token;
  } catch (error) {
    await clearTokens();

    const apiError: ApiError = {
      message: 'Failed to refresh token',
      isNetworkError: false,
      isAuthError: true,
    };

    if (isAxiosError(error)) {
      const errorData = error.response?.data as { error?: string; code?: string };
      apiError.status = error.response?.status;
      apiError.code = errorData?.code;
      apiError.message = errorData?.error || 'Failed to refresh token';
      apiError.details = error.response?.data;

      // Check for refresh token expiration
      if (
        errorData?.code === 'REFRESH_TOKEN_EXPIRED' ||
        errorData?.error === 'Refresh token has expired'
      ) {
        apiError.message = 'Refresh token has expired. Please sign in again.';
      }
    }

    throw apiError;
  }
}

/**
 * Normalize an error into ApiError format.
 */
function normalizeError(error: unknown): ApiError {
  if (isAxiosError(error)) {
    const axiosError = error as AxiosError<{
      error?: string;
      code?: string;
      message?: string;
    }>;

    const isNetworkError = !axiosError.response;
    const status = axiosError.response?.status;
    const responseData = axiosError.response?.data;

    return {
      status,
      code: responseData?.code,
      message:
        responseData?.error || responseData?.message || axiosError.message || 'An error occurred',
      details: responseData,
      isNetworkError,
      isAuthError: status === 401,
    };
  }

  if (error instanceof Error) {
    return {
      message: error.message,
      isNetworkError: false,
      isAuthError: false,
    };
  }

  return {
    message: 'An unknown error occurred',
    isNetworkError: false,
    isAuthError: false,
  };
}

/**
 * Create and configure the Axios instance.
 */
const http: AxiosInstance = axios.create({
  baseURL: 'https://theparkcrm.nexark.ai/api/v1',
  timeout: 30000,
  headers: {
    'Content-Type': 'application/json',
  },
});

/**
 * Request interceptor: Attach access token to requests.
 */
http.interceptors.request.use(
  async (config: InternalAxiosRequestConfig) => {
    const accessToken = await getAccessToken();

    if (accessToken) {
      config.headers.Authorization = `Bearer ${accessToken}`;
    }

    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

/**
 * Response interceptor: Handle token refresh and error normalization.
 */
http.interceptors.response.use(
  (response) => response,
  async (error: AxiosError) => {
    const originalRequest = error.config as AxiosRequestConfig & {
      _retry?: boolean;
    };

    // If not a 401 error, normalize and throw
    if (!error.response || error.response.status !== 401) {
      throw normalizeError(error);
    }

    // If this is a JWT_EXPIRED error and request hasn't been retried
    const responseData = error.response.data as
      | {
          code?: string;
          error?: string;
          message?: string;
        }
      | null
      | undefined;

    // Check for various expired token indicators
    // Ensure errorMessage is always a string
    const errorMessage =
      responseData && typeof responseData === 'object'
        ? responseData.message || responseData.error || ''
        : '';
    const errorMessageLower = typeof errorMessage === 'string' ? errorMessage.toLowerCase() : '';

    const isJwtExpired =
      responseData?.code === 'JWT_EXPIRED' ||
      responseData?.error === 'Token has expired' ||
      errorMessageLower.includes('token is expired') ||
      errorMessageLower.includes('token has expired') ||
      (responseData?.code === 'UNAUTHORIZED' && errorMessageLower.includes('expired'));

    if (isJwtExpired && !originalRequest._retry) {
      // If already refreshing, queue this request
      if (isRefreshing) {
        return new Promise((resolve, reject) => {
          subscribeTokenRefresh(
            async (token: string) => {
              if (originalRequest.headers) {
                originalRequest.headers.Authorization = `Bearer ${token}`;
              }
              try {
                const response = await http(originalRequest);
                resolve(response);
              } catch (err) {
                reject(normalizeError(err));
              }
            },
            (apiError: ApiError) => {
              reject(apiError);
            }
          );
        });
      }

      // Start refresh flow
      originalRequest._retry = true;
      isRefreshing = true;

      try {
        const newAccessToken = await refreshAccessToken();

        // Notify all queued requests
        onTokenRefreshed(newAccessToken);

        // Retry original request with new token
        if (originalRequest.headers) {
          originalRequest.headers.Authorization = `Bearer ${newAccessToken}`;
        }

        return http(originalRequest);
      } catch (refreshError) {
        // Notify all queued requests of failure
        const apiError = normalizeError(refreshError);
        onTokenRefreshed(null, apiError);

        // Clear tokens and update session store to trigger navigation to login
        await sessionStore().forceSignOut();

        throw apiError;
      } finally {
        isRefreshing = false;
      }
    }

    // If refresh token is missing or expired, clear tokens and throw
    const refreshToken = await getRefreshToken();
    if (!refreshToken) {
      // Clear tokens and update session store to trigger navigation to login
      await sessionStore().forceSignOut();
      const apiError: ApiError = {
        message: 'Authentication required',
        isNetworkError: false,
        isAuthError: true,
      };
      throw apiError;
    }

    // Normalize and throw other errors
    throw normalizeError(error);
  }
);

export default http;
