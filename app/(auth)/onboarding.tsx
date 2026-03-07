// app/(auth)/onboarding.tsx
import React, { useState } from 'react';
import { View, Text, KeyboardAvoidingView, Platform, ScrollView, Alert } from 'react-native';
import { useRouter } from 'expo-router';
import * as ImagePicker from 'expo-image-picker';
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
    const [avatarUrl, setAvatarUrl] = useState<string | null>(null);
    const [uploading, setUploading] = useState(false);
    const [loading, setLoading] = useState(false);

    const handlePickPhoto = async () => {
        const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
        if (status !== 'granted') {
            Alert.alert('Permission needed', 'Please allow access to your photo library.');
            return;
        }

        const result = await ImagePicker.launchImageLibraryAsync({
            mediaTypes: ImagePicker.MediaTypeOptions.Images,
            allowsEditing: true,
            aspect: [1, 1],
            quality: 0.7,
        });

        if (result.canceled || !result.assets?.[0]) return;

        const asset = result.assets[0];
        if (!session?.user) return;

        setUploading(true);
        try {
            const ext = asset.uri.split('.').pop() ?? 'jpg';
            const path = `${session.user.id}.${ext}`;

            const response = await fetch(asset.uri);
            const blob = await response.blob();

            const { error: uploadError } = await supabase.storage
                .from('avatars')
                .upload(path, blob, { upsert: true, contentType: `image/${ext}` });

            if (uploadError) throw uploadError;

            const { data: urlData } = supabase.storage.from('avatars').getPublicUrl(path);
            setAvatarUrl(urlData.publicUrl);
        } catch (err: any) {
            Alert.alert('Upload failed', err.message);
        } finally {
            setUploading(false);
        }
    };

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

        const { error } = await supabase.from('profiles').upsert({
            id: session.user.id,
            username: username.toLowerCase(),
            display_name: displayName,
            role: 'fan',
            ...(avatarUrl ? { avatar_url: avatarUrl } : {}),
            updated_at: new Date().toISOString(),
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
                    <Avatar name={displayName || 'User'} url={avatarUrl ?? undefined} size="xl" />
                    <Button
                        label={uploading ? 'Uploading…' : 'Upload Photo'}
                        onPress={handlePickPhoto}
                        variant="ghost"
                        size="sm"
                        isLoading={uploading}
                        className="mt-2"
                    />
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
