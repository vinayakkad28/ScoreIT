import { useEffect } from 'react';
import { supabase } from '../lib/supabase';
import { useAuthStore } from '../stores/authStore';

export function useAuth() {
    const { session, profile, initialized, setSession, setProfile, setInitialized, clearAuth } = useAuthStore();

    useEffect(() => {
        // Check active session
        supabase.auth.getSession().then(({ data: { session: activeSession } }) => {
            setSession(activeSession);
            if (activeSession) {
                fetchProfile(activeSession.user.id);
            } else {
                setInitialized(true);
            }
        });

        // Listen for auth changes
        const { data: { subscription } } = supabase.auth.onAuthStateChange(
            (_event, changedSession) => {
                setSession(changedSession);
                if (changedSession) {
                    fetchProfile(changedSession.user.id);
                } else {
                    clearAuth();
                    setInitialized(true);
                }
            }
        );

        return () => {
            subscription.unsubscribe();
        };
    }, []);

    const fetchProfile = async (userId: string) => {
        try {
            const { data, error } = await supabase
                .from('profiles')
                .select('*')
                .eq('id', userId)
                .single();

            if (!error && data) {
                setProfile(data);
            }
        } catch (e) {
            console.error('Error fetching profile', e);
        } finally {
            setInitialized(true); // Initialized regardless of profile fetch result
        }
    };

    const signOut = async () => {
        await supabase.auth.signOut();
        clearAuth();
    };

    return {
        session,
        profile,
        initialized,
        signOut,
        isAuthenticated: !!session,
    };
}
