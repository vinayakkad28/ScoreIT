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

const signUpSchema = z.object({
    email: z.string().email('Invalid email address'),
    password: z.string().min(6, 'Password must be at least 6 characters'),
    displayName: z.string().min(2, 'Display name is required'),
    countryCode: z.string().length(2, 'Must be a 2-letter country code (e.g., US, IN)'),
});

type SignUpFormData = z.infer<typeof signUpSchema>;

export default function SignUpScreen() {
    const { t } = useTranslation();
    const [error, setError] = useState<string | null>(null);

    const { control, handleSubmit, formState: { errors, isSubmitting } } = useForm<SignUpFormData>({
        resolver: zodResolver(signUpSchema),
        defaultValues: { email: '', password: '', displayName: '', countryCode: '' }
    });

    const onSubmit = async (data: SignUpFormData) => {
        setError(null);
        const { error: signUpError } = await supabase.auth.signUp({
            email: data.email,
            password: data.password,
            options: {
                data: {
                    display_name: data.displayName,
                    country_code: data.countryCode.toUpperCase(),
                },
            }
        });

        if (signUpError) {
            setError(signUpError.message);
        } else {
            router.replace('/(auth)/onboarding');
        }
    };

    return (
        <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'} className="flex-1 bg-background-dark">
            <ScrollView contentContainerStyle={{ flexGrow: 1, justifyContent: 'center', padding: 24 }}>
                <View className="mb-8 items-center">
                    <MaterialCommunityIcons name="trophy-outline" size={64} color="#3B82F6" className="mb-4" />
                    <Text className="text-text-primary text-[28px] font-bold">Create Account</Text>
                    <Text className="text-text-secondary mt-2 text-center">Join ScoreWise to start scoring live sports.</Text>
                </View>

                {error && (
                    <View className="bg-danger/20 p-3 rounded-md mb-4 border border-danger">
                        <Text className="text-danger text-center font-medium">{error}</Text>
                    </View>
                )}

                <Controller
                    control={control}
                    name="displayName"
                    render={({ field: { onChange, value } }) => (
                        <Input
                            label={t('auth.displayName')}
                            placeholder="e.g. John Doe"
                            value={value}
                            onChangeText={onChange}
                            error={errors.displayName?.message}
                        />
                    )}
                />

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

                <Controller
                    control={control}
                    name="countryCode"
                    render={({ field: { onChange, value } }) => (
                        <Input
                            label="Country Code"
                            placeholder="e.g. US, UK, BR, IN"
                            autoCapitalize="characters"
                            maxLength={2}
                            value={value}
                            onChangeText={onChange}
                            error={errors.countryCode?.message}
                        />
                    )}
                />

                <Button
                    onPress={handleSubmit(onSubmit)}
                    isLoading={isSubmitting}
                    className="mt-6 mb-4"
                >
                    {t('auth.signUp')}
                </Button>

                <View className="flex-row items-center justify-center">
                    <Text className="text-text-secondary">Already have an account? </Text>
                    <Link href="/(auth)/sign-in" asChild>
                        <Text className="text-accent font-semibold">{t('auth.signIn')}</Text>
                    </Link>
                </View>
            </ScrollView>
        </KeyboardAvoidingView>
    );
}
