// hooks/useAuth.ts
import { useEffect, useCallback } from 'react';
import type { Session, AuthChangeEvent } from '@supabase/supabase-js';
import { supabase } from '../lib/supabase';
import { useAuthStore } from '../stores/authStore';
import { Profile } from '../types';

export function useAuth() {
    const { session, profile, initialized, setSession, setProfile, setInitialized, signOut: clearStore } = useAuthStore();

    const fetchProfile = useCallback(async (userId: string) => {
        try {
            const { data, error } = await supabase
                .from('profiles')
                .select('*')
                .eq('id', userId)
                .single();

            if (error) throw error;
            setProfile(data as Profile);
        } catch (error) {
            console.error('Error fetching profile:', error);
        }
    }, [setProfile]);

    const signOut = useCallback(async () => {
        await supabase.auth.signOut();
        clearStore();
    }, [clearStore]);

    useEffect(() => {
        supabase.auth.getSession().then(({ data: { session: s } }: { data: { session: Session | null } }) => {
            setSession(s);
            if (s?.user) {
                fetchProfile(s.user.id).finally(() => setInitialized(true));
            } else {
                setInitialized(true);
            }
        });

        const { data: { subscription } } = supabase.auth.onAuthStateChange((_event: AuthChangeEvent, session: Session | null) => {
            setSession(session);
            if (session?.user) {
                fetchProfile(session.user.id);
            } else {
                setProfile(null);
            }
        });

        return () => {
            subscription.unsubscribe();
        };
    }, [fetchProfile, setInitialized, setProfile, setSession]);

    return {
        session,
        user: session?.user ?? null,
        profile,
        initialized,
        signOut,
        fetchProfile,
    };
}
