import { useEffect, useState } from 'react';
import type { User } from '@supabase/supabase-js';
import { supabase } from '../lib/supabase';

export function useAuth() {
  const [user, setUser] = useState<User | null>(null);
  const [ready, setReady] = useState(!supabase);

  useEffect(() => {
    if (!supabase) return;
    supabase.auth.getSession().then(({ data }) => {
      setUser(data.session?.user ?? null);
      setReady(true);
    });
    const { data } = supabase.auth.onAuthStateChange((_event, session) => setUser(session?.user ?? null));
    return () => data.subscription.unsubscribe();
  }, []);

  async function signIn(email: string, password: string): Promise<string | null> {
    if (!supabase) return null;
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    if (!error) return null;
    if (/invalid/i.test(error.message)) return 'Sai email hoặc mật khẩu rồi.';
    if (/fetch|network/i.test(error.message)) return 'Không có mạng, kiểm tra lại nha.';
    return 'Chưa đăng nhập được, thử lại nha.';
  }

  const signOut = () => supabase?.auth.signOut();

  return { user, ready, enabled: !!supabase, signIn, signOut };
}