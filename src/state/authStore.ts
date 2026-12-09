import { create } from 'zustand';
import type { Session } from '@supabase/supabase-js';
import { supabase } from '@/lib/supabase';
import { mapSupabaseUser, type AuthUser } from '@/models/auth';

interface SignUpInput {
  email: string;
  password: string;
  fullName: string;
  phone: string;
}

interface UpdateProfileInput {
  fullName: string;
  phone: string;
}

interface AuthState {
  user: AuthUser | null;
  session: Session | null;
  initialized: boolean;
  loading: boolean;
  init: () => Promise<void>;
  signIn: (email: string, password: string) => Promise<AuthUser>;
  signUp: (input: SignUpInput) => Promise<{ user: AuthUser | null; needsEmailConfirmation: boolean }>;
  resendConfirmation: (email: string) => Promise<void>;
  resetPassword: (email: string) => Promise<void>;
  updateProfile: (input: UpdateProfileInput) => Promise<AuthUser>;
  updatePassword: (newPassword: string) => Promise<void>;
  signOut: () => Promise<void>;
}

let authSubscriptionBound = false;

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  session: null,
  initialized: false,
  loading: false,

  init: async () => {
    if (!authSubscriptionBound) {
      authSubscriptionBound = true;
      supabase.auth.onAuthStateChange((_event, session) => {
        set({
          session,
          user: session?.user ? mapSupabaseUser(session.user) : null,
          initialized: true,
        });
      });
    }

    try {
      const { data } = await supabase.auth.getSession();
      set({
        session: data.session,
        user: data.session?.user ? mapSupabaseUser(data.session.user) : null,
        initialized: true,
      });
    } catch {
      set({ initialized: true });
    }
  },

  signIn: async (email, password) => {
    set({ loading: true });
    try {
      const { data, error } = await supabase.auth.signInWithPassword({
        email: email.trim(),
        password,
      });
      if (error) throw error;
      if (!data.user || !data.session) {
        throw new Error('Không thể khởi tạo phiên đăng nhập.');
      }
      const mapped = mapSupabaseUser(data.user);
      set({ session: data.session, user: mapped, loading: false });
      return mapped;
    } catch (err) {
      set({ loading: false });
      throw err;
    }
  },

  signUp: async ({ email, password, fullName, phone }) => {
    set({ loading: true });
    try {
      const { data, error } = await supabase.auth.signUp({
        email: email.trim(),
        password,
        options: {
          emailRedirectTo: `${window.location.origin}/login`,
          data: {
            full_name: fullName.trim(),
            phone: phone.replace(/\s+/g, ''),
          },
        },
      });
      if (error) throw error;

      // Supabase returns identities = [] when email already exists and confirm-email is enabled
      if (data.user && Array.isArray(data.user.identities) && data.user.identities.length === 0) {
        throw new Error('User already registered');
      }

      const mapped = data.user ? mapSupabaseUser(data.user) : null;
      const needsEmailConfirmation = !data.session;

      if (data.session && mapped) {
        set({ session: data.session, user: mapped, loading: false });
      } else {
        set({ loading: false });
      }

      return { user: mapped, needsEmailConfirmation };
    } catch (err) {
      set({ loading: false });
      throw err;
    }
  },

  resendConfirmation: async (email) => {
    set({ loading: true });
    try {
      const { error } = await supabase.auth.resend({
        type: 'signup',
        email: email.trim(),
        options: { emailRedirectTo: `${window.location.origin}/login` },
      });
      if (error) throw error;
    } finally {
      set({ loading: false });
    }
  },

  resetPassword: async (email) => {
    set({ loading: true });
    try {
      const { error } = await supabase.auth.resetPasswordForEmail(email.trim(), {
        redirectTo: `${window.location.origin}/account`,
      });
      if (error) throw error;
    } finally {
      set({ loading: false });
    }
  },

  updateProfile: async ({ fullName, phone }) => {
    set({ loading: true });
    try {
      const { data, error } = await supabase.auth.updateUser({
        data: {
          full_name: fullName.trim(),
          phone: phone.replace(/\s+/g, ''),
        },
      });
      if (error) throw error;
      if (!data.user) throw new Error('Không thể cập nhật tài khoản.');
      const mapped = mapSupabaseUser(data.user);
      set({ user: mapped, loading: false });
      return mapped;
    } catch (err) {
      set({ loading: false });
      throw err;
    }
  },

  updatePassword: async (newPassword) => {
    set({ loading: true });
    try {
      const { error } = await supabase.auth.updateUser({ password: newPassword });
      if (error) throw error;
    } finally {
      set({ loading: false });
    }
  },

  signOut: async () => {
    set({ loading: true });
    try {
      const { error } = await supabase.auth.signOut();
      if (error) throw error;
      set({ user: null, session: null, loading: false });
    } catch (err) {
      set({ loading: false });
      throw err;
    }
  },
}));
