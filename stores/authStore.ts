import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Session } from '@supabase/supabase-js';
import { Database } from '../types/database';

type Profile = Database['public']['Tables']['profiles']['Row'];

interface AuthState {
    session: Session | null;
    profile: Profile | null;
    initialized: boolean;
    setSession: (session: Session | null) => void;
    setProfile: (profile: Profile | null) => void;
    setInitialized: (initialized: boolean) => void;
    clearAuth: () => void;
}

export const useAuthStore = create<AuthState>()(
    persist(
        (set) => ({
            session: null,
            profile: null,
            initialized: false,
            setSession: (session) => set({ session }),
            setProfile: (profile) => set({ profile }),
            setInitialized: (initialized) => set({ initialized }),
            clearAuth: () => set({ session: null, profile: null }),
        }),
        {
            name: 'auth-storage',
            storage: createJSONStorage(() => AsyncStorage),
            partialize: (state) => ({ session: state.session, profile: state.profile }),
        }
    )
);
