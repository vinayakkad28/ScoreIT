import 'react-native-url-polyfill/auto';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.EXPO_PUBLIC_SUPABASE_URL || 'https://dummy.supabase.co';
const supabaseAnonKey = process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY || 'dummy_key';

// Mock client logic for development when Supabase isn't configured
const isMissingConfig = supabaseUrl.includes('your_supabase_url') || supabaseUrl === 'https://dummy.supabase.co';

export const supabase = isMissingConfig
    ? {
        auth: {
            signInWithOtp: async () => ({
                data: { user: { id: 'mock-id', email: 'mock@example.com' } },
                error: null
            }),
            signUp: async () => ({
                data: { user: { id: 'mock-id', email: 'mock@example.com' } },
                error: null
            }),
            signOut: async () => ({ error: null }),
            getSession: async () => ({ data: { session: null } }),
            onAuthStateChange: (callback: any) => {
                // Simulate an instant sign-in event so the listener picks it up
                // We'll just provide the unsubscribe property.
                return { data: { subscription: { unsubscribe: () => { } } } };
            }
        },
        from: () => ({
            select: () => ({
                eq: () => ({
                    single: async () => ({
                        data: { id: 'mock-id', full_name: 'Test Setup', role: 'player' },
                        error: null
                    })
                })
            })
        })
    } as any
    : createClient(supabaseUrl, supabaseAnonKey, {
        auth: {
            storage: AsyncStorage,
            autoRefreshToken: true,
            persistSession: true,
            detectSessionInUrl: false,
        },
    });
