// ==========================================
// Auth Types
// ==========================================

export type UserRole = "user" | "admin" | "responder" | "medical_professional";

export interface UserProfile {
  id: string;
  full_name: string | null;
  role: UserRole;
  phone: string | null;
  emergency_contact_name: string | null;
  emergency_contact_phone: string | null;
  blood_group: string | null;
  medical_conditions: string[];
  allergies: string[];
  avatar_url: string | null;
  locale: string;
  created_at: string;
  updated_at: string;
}

export interface AuthState {
  user: UserProfile | null;
  session: { access_token: string; refresh_token: string } | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  error: string | null;
}

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface SignupCredentials {
  email: string;
  password: string;
  full_name: string;
}
