import React, { useState } from 'react';
import { View, Text, KeyboardAvoidingView, Platform, ScrollView } from 'react-native';
import { Link, router } from 'expo-router';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { supabase } from '../../lib/supabase';
import { Input } from '../../components/ui/Input';
import { Button } from '../../components/ui/Button';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useTranslation } from 'react-i18next';

const signInSchema = z.object({
    email: z.string().email('Invalid email address'),
    password: z.string().min(1, 'Password is required'),
});

type SignInFormData = z.infer<typeof signInSchema>;

export default function SignInScreen() {
    const { t } = useTranslation();
    const [error, setError] = useState<string | null>(null);

    const { control, handleSubmit, formState: { errors, isSubmitting } } = useForm<SignInFormData>({
        resolver: zodResolver(signInSchema),
        defaultValues: { email: '', password: '' }
    });

    const onSubmit = async (data: SignInFormData) => {
        setError(null);
        const { error: signInError } = await supabase.auth.signInWithPassword({
            email: data.email,
            password: data.password,
        });

        if (signInError) {
            setError(signInError.message);
        } else {
            router.replace('/(tabs)');
        }
    };

    return (
        <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'} className="flex-1 bg-background-dark">
            <ScrollView contentContainerStyle={{ flexGrow: 1, justifyContent: 'center', padding: 24 }}>
                <View className="mb-8 items-center">
                    <MaterialCommunityIcons name="trophy" size={64} color="#3B82F6" className="mb-4" />
                    <Text className="text-text-primary text-[28px] font-bold">Welcome Back</Text>
                    <Text className="text-text-secondary mt-2 text-center">Sign in to SCOREWISE to continue.</Text>
                </View>

                {error && (
                    <View className="bg-danger/20 p-3 rounded-md mb-4 border border-danger">
                        <Text className="text-danger text-center font-medium">{error}</Text>
                    </View>
                )}

                <Controller
                    control={control}
                    name="email"
                    render={({ field: { onChange, value } }) => (
                        <Input
                            label={t('auth.email')}
                            placeholder="john@example.com"
                            keyboardType="email-address"
                            autoCapitalize="none"
                            value={value}
                            onChangeText={onChange}
                            error={errors.email?.message}
                        />
                    )}
                />

                <Controller
                    control={control}
                    name="password"
                    render={({ field: { onChange, value } }) => (
                        <Input
                            label={t('auth.password')}
                            placeholder="••••••••"
                            secureTextEntry
                            value={value}
                            onChangeText={onChange}
                            error={errors.password?.message}
                        />
                    )}
                />

                <Button
                    onPress={handleSubmit(onSubmit)}
                    isLoading={isSubmitting}
                    className="mt-6 mb-4"
                >
                    {t('auth.signIn')}
                </Button>

                <View className="flex-row items-center justify-center">
                    <Text className="text-text-secondary">Don't have an account? </Text>
                    <Link href="/(auth)/sign-up" asChild>
                        <Text className="text-accent font-semibold">{t('auth.signUp')}</Text>
                    </Link>
                </View>
            </ScrollView>
        </KeyboardAvoidingView>
    );
}
