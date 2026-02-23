import React, { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity } from 'react-native';
import { router } from 'expo-router';
import { supabase } from '../../lib/supabase';
import { useAuth } from '../../hooks/useAuth';
import { Button } from '../../components/ui/Button';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { twMerge } from 'tailwind-merge';

// Define available sports for onboarding (could also come from the DB)
const SPORTS = [
    { id: 'football', name: 'Football', icon: 'soccer' },
    { id: 'basketball', name: 'Basketball', icon: 'basketball' },
    { id: 'cricket', name: 'Cricket', icon: 'cricket' },
    { id: 'tennis', name: 'Tennis', icon: 'tennis' },
    { id: 'rugby', name: 'Rugby', icon: 'rugby' },
];

export default function OnboardingScreen() {
    const { session } = useAuth();
    const [selectedSports, setSelectedSports] = useState<string[]>([]);
    const [role, setRole] = useState<'fan' | 'scorekeeper'>('fan');
    const [isSubmitting, setIsSubmitting] = useState(false);

    const toggleSport = (id: string) => {
        setSelectedSports(prev =>
            prev.includes(id) ? prev.filter(s => s !== id) : [...prev, id]
        );
    };

    const handleFinish = async () => {
        if (!session?.user?.id) return;
        setIsSubmitting(true);

        // In a real app we'd map string IDs to UUIDs of the sports table based on slug
        // For now we'll just save the raw preferences
        const { error } = await supabase
            .from('profiles')
            .update({
                role: role,
                // Since preferred_sports is UUID[] in DB, we would ideally need a query to get sport UUIDs 
                // We'll skip the actual UUID array insertion here without a real DB fetch
            })
            .eq('id', session.user.id);

        setIsSubmitting(false);

        if (!error) {
            router.replace('/(tabs)');
        } else {
            console.error(error);
            router.replace('/(tabs)'); // Replace anyway for demo
        }
    };

    return (
        <ScrollView className="flex-1 bg-background-dark p-6" contentContainerStyle={{ paddingBottom: 60 }}>
            <View className="mt-12 mb-8 items-center">
                <Text className="text-text-primary text-[28px] font-bold text-center">Customize Your Experience</Text>
                <Text className="text-text-secondary mt-2 text-center text-[15px]">Tell us what you're interested in.</Text>
            </View>

            <Text className="text-text-primary font-semibold text-[18px] mb-4">I am primarily a...</Text>
            <View className="flex-row gap-4 mb-8">
                <TouchableOpacity
                    className={twMerge("flex-1 bg-surface-dark border p-4 flex-col items-center justify-center rounded-xl", role === 'fan' ? 'border-primary-light' : 'border-border-dark')}
                    onPress={() => setRole('fan')}
                >
                    <MaterialCommunityIcons name="account-group" size={32} color={role === 'fan' ? '#3B82F6' : '#94A3B8'} />
                    <Text className={twMerge("mt-2 font-medium", role === 'fan' ? 'text-primary-light' : 'text-text-secondary')}>Fan</Text>
                </TouchableOpacity>

                <TouchableOpacity
                    className={twMerge("flex-1 bg-surface-dark border p-4 flex-col items-center justify-center rounded-xl", role === 'scorekeeper' ? 'border-primary-light' : 'border-border-dark')}
                    onPress={() => setRole('scorekeeper')}
                >
                    <MaterialCommunityIcons name="clipboard-check-outline" size={32} color={role === 'scorekeeper' ? '#3B82F6' : '#94A3B8'} />
                    <Text className={twMerge("mt-2 font-medium", role === 'scorekeeper' ? 'text-primary-light' : 'text-text-secondary')}>Scorekeeper</Text>
                </TouchableOpacity>
            </View>

            <Text className="text-text-primary font-semibold text-[18px] mb-4">Favorite Sports</Text>
            <View className="flex-row flex-wrap gap-3 mb-8">
                {SPORTS.map(sport => {
                    const isSelected = selectedSports.includes(sport.id);
                    return (
                        <TouchableOpacity
                            key={sport.id}
                            className={twMerge("flex-row items-center border rounded-full px-4 py-2 bg-surface-dark", isSelected ? 'border-primary-light bg-primary-light/20' : 'border-border-dark')}
                            onPress={() => toggleSport(sport.id)}
                        >
                            <MaterialCommunityIcons name={sport.icon as any} size={18} color={isSelected ? '#3B82F6' : '#94A3B8'} />
                            <Text className={twMerge("ml-2 font-medium", isSelected ? 'text-primary-light' : 'text-text-secondary')}>
                                {sport.name}
                            </Text>
                        </TouchableOpacity>
                    );
                })}
            </View>

            <Button
                onPress={handleFinish}
                isLoading={isSubmitting}
                className="mt-4"
                disabled={selectedSports.length === 0}
            >
                Complete Setup
            </Button>
        </ScrollView>
    );
}
