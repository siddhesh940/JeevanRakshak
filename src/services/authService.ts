// ==========================================
// Auth Service
// ==========================================

import type {
    LoginCredentials,
    SignupCredentials,
    UserProfile,
} from "../types/auth";
import { isSupabaseConfigured, supabase } from "./supabase";

// ---- Auth Operations ----

export async function login({ email, password }: LoginCredentials) {
  if (!isSupabaseConfigured()) {
    throw new Error("Supabase not configured. App works in offline-only mode.");
  }
  const { data, error } = await supabase.auth.signInWithPassword({
    email,
    password,
  });
  if (error) throw error;
  return data;
}

export async function signup({
  email,
  password,
  full_name,
}: SignupCredentials) {
  if (!isSupabaseConfigured()) {
    throw new Error("Supabase not configured. App works in offline-only mode.");
  }
  const { data, error } = await supabase.auth.signUp({
    email,
    password,
    options: {
      data: { full_name },
    },
  });
  if (error) throw error;
  return data;
}

export async function logout() {
  const { error } = await supabase.auth.signOut();
  if (error) throw error;
}

export async function getCurrentUser() {
  const {
    data: { user },
  } = await supabase.auth.getUser();
  return user;
}

export async function getSession() {
  const {
    data: { session },
  } = await supabase.auth.getSession();
  return session;
}

// ---- Profile Operations ----

export async function getUserProfile(
  userId: string,
): Promise<UserProfile | null> {
  if (!isSupabaseConfigured()) return null;

  const { data, error } = await supabase
    .from("profiles")
    .select("*")
    .eq("id", userId)
    .single();

  if (error) return null;
  return data as UserProfile;
}

export async function updateUserProfile(
  userId: string,
  updates: Partial<UserProfile>,
): Promise<UserProfile | null> {
  if (!isSupabaseConfigured()) return null;

  const { data, error } = await supabase
    .from("profiles")
    .update(updates)
    .eq("id", userId)
    .select()
    .single();

  if (error) throw error;
  return data as UserProfile;
}

// ---- Auth State Listener ----

export function onAuthStateChange(
  callback: (event: string, session: unknown) => void,
) {
  return supabase.auth.onAuthStateChange(callback);
}

// ---- Role Checks ----

export function isAdmin(profile: UserProfile | null): boolean {
  return profile?.role === "admin";
}

export function isResponder(profile: UserProfile | null): boolean {
  return profile?.role === "responder" || profile?.role === "admin";
}

export function isMedicalProfessional(profile: UserProfile | null): boolean {
  return profile?.role === "medical_professional" || profile?.role === "admin";
}
