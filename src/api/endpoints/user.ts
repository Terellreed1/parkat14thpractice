import http from '../http';

export type MemberTier = 'bronze' | 'silver' | 'gold' | 'platinum' | 'black';
export type MemberStatus = 'active' | 'inactive' | 'vip_hold';

export interface UserProfile {
  id: string;
  first_name: string;
  last_name: string;
  email: string;
  phone: string | null;
  profile_photo_url: string | null;
  tier: MemberTier;
  status: MemberStatus;
  membership_start_date: string;
  membership_expiry_date: string;
  drinks_remaining_today: number;
  drinks_used_today: number;
  no_show_count: number;
  cancellation_count_month: number;
  created_at: string;
}

interface ApiResponse<T> {
  success: boolean;
  data: T;
  error: string | null;
}

/**
 * Get the current authenticated member's profile.
 * Endpoint: GET /api/v1/members/me
 */
export async function getUserProfile(): Promise<UserProfile> {
  const response = await http.get<ApiResponse<UserProfile>>('/members/me');

  if (!response.data.success || !response.data.data) {
    throw new Error(response.data.error || 'Failed to load profile');
  }

  return response.data.data;
}
