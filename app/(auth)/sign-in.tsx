// app/(auth)/sign-in.tsx
import React, { useState } from 'react';
import { View, Text, Alert, KeyboardAvoidingView, Platform, ScrollView } from 'react-native';
import { useRouter } from 'expo-router';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';
import { Colors } from '../../constants/colors';
import { supabase } from '../../lib/supabase';

export default function SignInScreen() {
    const router = useRouter();
    const [email, setEmail] = useState('');
    const [loading, setLoading] = useState(false);

    const handleMagicLink = async () => {
        if (!email) {
            Alert.alert('Error', 'Please enter your email.');
            return;
        }
        setLoading(true);

        // DEV BYPASS: Allow UI testing locally
        const isBypass = !process.env.EXPO_PUBLIC_SUPABASE_URL || process.env.EXPO_PUBLIC_SUPABASE_URL.includes('your_supabase_url');
        if (isBypass) {
            setLoading(false);
            if (Platform.OS === 'web') {
                window.alert('Development Mode: Supabase not configured. Redirecting to app.');
            }
            router.replace('/(tabs)');
            return;
        }

        const { error } = await supabase.auth.signInWithOtp({ email, options: { emailRedirectTo: 'scorewise://' } });
        setLoading(false);

        if (error) {
            Alert.alert('Error', error.message);
        } else {
            Alert.alert('Check your inbox', 'We sent a magic link to your email.');
        }
    };

    return (
        <KeyboardAvoidingView
            behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
            className="flex-1 bg-bg"
        >
            <ScrollView contentContainerStyle={{ flexGrow: 1, justifyContent: 'center', padding: 24 }}>
                <Text className="text-textPrimary text-3xl font-extrabold mb-2">Welcome back</Text>
                <Text className="text-textSecondary text-base mb-8">Sign in to your account</Text>

                <Input
                    label="Email Address"
                    placeholder="your@email.com"
                    value={email}
                    onChangeText={setEmail}
                    keyboardType="email-address"
                    autoCapitalize="none"
                />

                <View className="mt-4">
                    <Button
                        label="Send Magic Link"
                        onPress={handleMagicLink}
                        variant="primary"
                        size="lg"
                        isLoading={loading}
                        fullWidth
                    />
                </View>

                <View className="flex-row items-center my-8">
                    <View className="flex-1 h-px bg-border" />
                    <Text className="px-4 text-textMuted text-xs uppercase font-bold tracking-wider">OR</Text>
                    <View className="flex-1 h-px bg-border" />
                </View>

                <Button
                    label="Continue with Google"
                    onPress={() => { }}
                    variant="secondary"
                    size="lg"
                    fullWidth
                    className="mb-3"
                />
                <Button
                    label="Continue with Apple"
                    onPress={() => { }}
                    variant="secondary"
                    size="lg"
                    fullWidth
                />

                <View className="mt-8 self-center">
                    <Button label="Back to Welcome" onPress={() => router.back()} variant="ghost" />
                </View>
            </ScrollView>
        </KeyboardAvoidingView>
    );
}
