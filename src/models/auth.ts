import type { User } from '@supabase/supabase-js';

export interface AuthUser {
  id: string;
  email: string;
  fullName: string;
  phone: string;
  emailConfirmed: boolean;
  createdAt?: string;
}

export function mapSupabaseUser(user: User): AuthUser {
  const meta = (user.user_metadata ?? {}) as Record<string, unknown>;
  const fullName =
    typeof meta.full_name === 'string' && meta.full_name.trim()
      ? meta.full_name.trim()
      : (user.email?.split('@')[0] ?? 'Người dùng');
  const phone = typeof meta.phone === 'string' ? meta.phone.trim() : '';

  return {
    id: user.id,
    email: user.email ?? '',
    fullName,
    phone,
    emailConfirmed: Boolean(user.email_confirmed_at),
    createdAt: user.created_at,
  };
}
