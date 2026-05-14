import { createContext, useContext, useEffect, useState, useCallback, type ReactNode } from 'react';
import { supabase } from '../lib/supabase';
import type { User, Session } from '@supabase/supabase-js';

export interface Profile {
  id: string;
  full_name: string;
  avatar_url: string;
  phone: string;
  bio: string;
}

export interface Enrollment {
  id: string;
  course_slug: string;
  course_name: string;
  progress: number;
  created_at: string;
}

interface AuthState {
  user: User | null;
  session: Session | null;
  profile: Profile | null;
  enrollments: Enrollment[];
  loading: boolean;
  signIn: (email: string, password: string) => Promise<{ error: string | null }>;
  signUp: (email: string, password: string, fullName: string, phone?: string) => Promise<{ error: string | null }>;
  signOut: () => Promise<void>;
  refreshProfile: () => Promise<void>;
  refreshEnrollments: () => Promise<void>;
  updateProfile: (updates: Partial<Profile>) => Promise<{ error: string | null }>;
  enrollInCourse: (slug: string, name: string) => Promise<{ error: string | null }>;
  unenrollFromCourse: (slug: string) => Promise<{ error: string | null }>;
}

const AuthContext = createContext<AuthState | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [session, setSession] = useState<Session | null>(null);
  const [profile, setProfile] = useState<Profile | null>(null);
  const [enrollments, setEnrollments] = useState<Enrollment[]>([]);
  const [loading, setLoading] = useState(true);

  const refreshProfile = useCallback(async () => {
    if (!user) { setProfile(null); return; }
    const { data } = await supabase
      .from('profiles')
      .select('*')
      .eq('id', user.id)
      .maybeSingle();
    setProfile(data ?? null);
  }, [user]);

  const refreshEnrollments = useCallback(async () => {
    if (!user) { setEnrollments([]); return; }
    const { data } = await supabase
      .from('enrollments')
      .select('*')
      .eq('user_id', user.id)
      .order('created_at', { ascending: false });
    setEnrollments(data ?? []);
  }, [user]);

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session: s } }) => {
      setSession(s);
      setUser(s?.user ?? null);
      setLoading(false);
    });

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, s) => {
      setSession(s);
      setUser(s?.user ?? null);
      setLoading(false);
    });

    return () => subscription.unsubscribe();
  }, []);

  useEffect(() => { refreshProfile(); }, [refreshProfile]);
  useEffect(() => { refreshEnrollments(); }, [refreshEnrollments]);

  const signIn = async (email: string, password: string) => {
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) {
      if (error.message.toLowerCase().includes('email not confirmed')) {
        return { error: 'Please confirm your email first. Check your inbox for a confirmation link, or sign up again.' };
      }
      return { error: error.message };
    }
    return { error: null };
  };

  const signUp = async (email: string, password: string, fullName: string, phone?: string) => {
    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: { data: { full_name: fullName, phone: phone ?? '' } },
    });

    if (error) return { error: error.message };

    // If email confirmation is disabled, the user is auto-confirmed and we get a session
    if (data.session) return { error: null };

    // Email confirmation is enabled — auto-confirm via our edge function
    if (data.user) {
      try {
        const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
        const anonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;
        const sessionToken = (await supabase.auth.getSession()).data.session?.access_token;

        await fetch(`${supabaseUrl}/functions/v1/auto-confirm`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${sessionToken}`,
            'apikey': anonKey,
          },
          body: JSON.stringify({ userId: data.user.id }),
        });

        // Now try to sign in after auto-confirmation
        const { error: signInError } = await supabase.auth.signInWithPassword({ email, password });
        if (signInError) {
          return { error: 'Account created! Please try logging in with your credentials.' };
        }
        return { error: null };
      } catch {
        return { error: 'Account created! Please try logging in with your credentials.' };
      }
    }

    return { error: null };
  };

  const signOut = async () => {
    await supabase.auth.signOut();
    setProfile(null);
    setEnrollments([]);
  };

  const updateProfile = async (updates: Partial<Profile>) => {
    if (!user) return { error: 'Not authenticated' };
    const { error } = await supabase
      .from('profiles')
      .update({ ...updates, updated_at: new Date().toISOString() })
      .eq('id', user.id);
    if (!error) await refreshProfile();
    return { error: error?.message ?? null };
  };

  const enrollInCourse = async (slug: string, name: string) => {
    if (!user) return { error: 'Not authenticated' };
    const { error } = await supabase
      .from('enrollments')
      .insert({ user_id: user.id, course_slug: slug, course_name: name, full_name: profile?.full_name ?? '' });
    if (!error) await refreshEnrollments();
    return { error: error?.message ?? null };
  };

  const unenrollFromCourse = async (slug: string) => {
    if (!user) return { error: 'Not authenticated' };
    const { error } = await supabase
      .from('enrollments')
      .delete()
      .eq('user_id', user.id)
      .eq('course_slug', slug);
    if (!error) await refreshEnrollments();
    return { error: error?.message ?? null };
  };

  return (
    <AuthContext.Provider value={{
      user, session, profile, enrollments, loading,
      signIn, signUp, signOut, refreshProfile, refreshEnrollments,
      updateProfile, enrollInCourse, unenrollFromCourse,
    }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}
