// stores/authStore.ts
import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Session } from '@supabase/supabase-js';
import { Profile } from '../types';

interface AuthState {
    session: Session | null;
    profile: Profile | null;
    initialized: boolean;
    setSession: (session: Session | null) => void;
    setProfile: (profile: Profile | null) => void;
    setInitialized: (initialized: boolean) => void;
    signOut: () => void;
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
            signOut: () => set({ session: null, profile: null }),
        }),
        {
            name: 'scorewise-auth-storage',
            storage: createJSONStorage(() => AsyncStorage),
            partialize: (state) => ({ session: state.session, profile: state.profile }),
        }
    )
);
