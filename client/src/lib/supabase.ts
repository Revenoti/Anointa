import { createClient } from '@supabase/supabase-js';

// Client-side Supabase configuration
const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || '';
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || '';

export const supabase = supabaseUrl && supabaseAnonKey 
  ? createClient(supabaseUrl, supabaseAnonKey)
  : null;

export const API_BASE_URL = '';

export async function apiCall(endpoint: string, options: RequestInit = {}) {
  const token = localStorage.getItem('auth-token');
  
  const response = await fetch(`${API_BASE_URL}${endpoint}`, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...(token && { Authorization: `Bearer ${token}` }),
      ...options.headers,
    },
  });

  if (!response.ok) {
    const error = await response.text();
    throw new Error(error || `HTTP error! status: ${response.status}`);
  }

  return response.json();
}

export function setAuthToken(token: string) {
  localStorage.setItem('auth-token', token);
}

export function removeAuthToken() {
  localStorage.removeItem('auth-token');
}

export function getAuthToken() {
  return localStorage.getItem('auth-token');
}
