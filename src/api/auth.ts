import { supabase } from '@/lib/supabase';
import type { Provider } from '@supabase/supabase-js';

export async function signUp({
  email,
  password,
}: {
  email: string;
  password: string;
}) {
  // 매개변수에 객체로 선언하는 이유는
  const { data, error } = await supabase.auth.signUp({ email, password });

  if (error) throw error;
  return data;
}

export async function signInWithPassword({
  email,
  password,
}: {
  email: string;
  password: string;
}) {
  const { data, error } = await supabase.auth.signInWithPassword({
    email,
    password,
  });

  if (error) throw error;
  return data;
}

export async function signInWithOAuth(provider: Provider) {
  const { data, error } = await supabase.auth.signInWithOAuth({
    provider,
  });

  if (error) throw error;
  return data;
}
