// app/(auth)/onboarding.tsx
import React, { useState } from 'react';
import { View, Text, KeyboardAvoidingView, Platform, ScrollView, Alert } from 'react-native';
import { useRouter } from 'expo-router';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';
import { Avatar } from '../../components/ui/Avatar';
import { supabase } from '../../lib/supabase';
import { useAuth } from '../../hooks/useAuth';

export default function OnboardingScreen() {
    const router = useRouter();
    const { session, fetchProfile } = useAuth();

    const [username, setUsername] = useState('');
    const [displayName, setDisplayName] = useState('');
    const [loading, setLoading] = useState(false);

    const handleComplete = async () => {
        if (!username || !displayName) {
            Alert.alert('Required', 'Please fill in both fields.');
            return;
        }

        if (!session?.user) {
            Alert.alert('Error', 'No authenticated user found.');
            return;
        }

        setLoading(true);

        // In a real app, you would also upload the avatar here if selected
        const { error } = await supabase.from('profiles').upsert({
            id: session.user.id,
            username: username.toLowerCase(),
            display_name: displayName,
            role: 'fan',
            updated_at: new Date().toISOString()
        });

        setLoading(false);

        if (error) {
            Alert.alert('Error updating profile', error.message);
        } else {
            await fetchProfile(session.user.id);
            router.replace('/(tabs)');
        }
    };

    return (
        <KeyboardAvoidingView
            behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
            className="flex-1 bg-bg"
        >
            <ScrollView contentContainerStyle={{ flexGrow: 1, padding: 24, paddingTop: 60 }}>

                <View className="items-center mb-8">
                    <Text className="text-textPrimary text-3xl font-extrabold mb-2 text-center">Complete your profile</Text>
                    <Text className="text-textSecondary text-base text-center">Tell us a bit about yourself</Text>
                </View>

                <View className="items-center mb-8">
                    <Avatar name={displayName || "User"} size="xl" />
                    <Button label="Upload Photo" onPress={() => { }} variant="ghost" size="sm" className="mt-2" />
                </View>

                <Input
                    label="Display Name"
                    placeholder="John Doe"
                    value={displayName}
                    onChangeText={setDisplayName}
                    maxLength={30}
                />

                <Input
                    label="Username"
                    placeholder="johndoe123"
                    value={username}
                    onChangeText={setUsername}
                    autoCapitalize="none"
                    maxLength={30}
                />

                <View className="mt-8 flex-1 justify-end pb-8">
                    <Button
                        label="Complete Setup"
                        onPress={handleComplete}
                        variant="primary"
                        size="lg"
                        isLoading={loading}
                        fullWidth
                    />
                </View>
            </ScrollView>
        </KeyboardAvoidingView>
    );
}
