import { supabase } from './supabaseClient';

//Sign up with E & P
export async function signUp(email: string, password: string) {
  const { data, error } = await supabase.auth.signUp({email, password});

  if (error) { throw error; }
  return data;
}

//login w/ E&P
export async function signIn(email: string, password: string) {
  const { data, error } = await supabase.auth.signInWithPassword({email, password});

  if (error) { throw error; }
  return data;
}

//social login
export async function signInWithProvider(provider: 'google' | 'github' | 'facebook') {
    const { data, error } = await supabase.auth.signInWithOAuth({ provider });

    if (error) { throw error; }
    return data;
}

//signout
export async function signOut() {
  const { error } = await supabase.auth.signOut();

    if (error) throw error;
    
}