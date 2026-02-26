// app/(auth)/sign-up.tsx
import React, { useState } from 'react';
import { View, Text, Alert, KeyboardAvoidingView, Platform, ScrollView } from 'react-native';
import { useRouter } from 'expo-router';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';
import { supabase } from '../../lib/supabase';

export default function SignUpScreen() {
    const router = useRouter();
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [loading, setLoading] = useState(false);

    const handleSignUp = async () => {
        if (!email || !password) {
            Alert.alert('Error', 'Please fill in all fields.');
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

        const { error } = await supabase.auth.signUp({
            email,
            password,
        });
        setLoading(false);

        if (error) {
            Alert.alert('Sign Up Failed', error.message);
        } else {
            Alert.alert('Success', 'Please check your inbox for email verification.', [
                { text: 'OK', onPress: () => router.push('/(auth)/onboarding') }
            ]);
        }
    };

    return (
        <KeyboardAvoidingView
            behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
            className="flex-1 bg-bg"
        >
            <ScrollView contentContainerStyle={{ flexGrow: 1, justifyContent: 'center', padding: 24 }}>
                <Text className="text-textPrimary text-3xl font-extrabold mb-2">Create Account</Text>
                <Text className="text-textSecondary text-base mb-8">Join ScoreWise today</Text>

                <Input
                    label="Email Address"
                    placeholder="your@email.com"
                    value={email}
                    onChangeText={setEmail}
                    keyboardType="email-address"
                    autoCapitalize="none"
                />

                <Input
                    label="Password"
                    placeholder="••••••••"
                    value={password}
                    onChangeText={setPassword}
                    secureTextEntry
                />

                <View className="mt-4">
                    <Button
                        label="Sign Up"
                        onPress={handleSignUp}
                        variant="primary"
                        size="lg"
                        isLoading={loading}
                        fullWidth
                    />
                </View>

                <View className="flex-row justify-center mt-6">
                    <Text className="text-textSecondary">Already have an account? </Text>
                    <Text
                        className="text-brandLight font-bold"
                        onPress={() => router.push('/(auth)/sign-in')}
                    >
                        Sign In
                    </Text>
                </View>

                <View className="mt-12 self-center">
                    <Button label="Back to Welcome" onPress={() => router.back()} variant="ghost" />
                </View>
            </ScrollView>
        </KeyboardAvoidingView>
    );
}
