// app/ground-owner/onboarding.tsx
import React from 'react';
import { View, Text, ScrollView, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Colors } from '../../constants/colors';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';

export default function GroundOwnerOnboardingScreen() {
    const router = useRouter();

    return (
        <SafeAreaView edges={['top', 'bottom']} className="flex-1 bg-bg">
            <View className="flex-row items-center p-4 border-b border-border bg-bgSurface">
                <TouchableOpacity onPress={() => router.back()} className="p-2 -ml-2">
                    <MaterialCommunityIcons name="arrow-left" size={24} color={Colors.textPrimary} />
                </TouchableOpacity>
                <Text className="text-textPrimary text-xl font-bold ml-2 flex-1">List your Ground</Text>
            </View>

            <ScrollView className="flex-1 px-4 pt-6">
                <View className="mb-6">
                    <Text className="text-brand font-bold text-sm tracking-widest uppercase mb-2">Partner with us</Text>
                    <Text className="text-textPrimary text-2xl font-extrabold leading-tight">Turn your turf into a thriving sports hub</Text>
                </View>

                <Input label="Facility Name" placeholder="e.g. KickOff Arena" className="mb-4" />
                <Input label="Location (City)" placeholder="e.g. Mumbai" className="mb-4" />
                <Input label="Contact Number" placeholder="+x xxxx xxxxxx" className="mb-6" />

                <Text className="text-textPrimary font-bold mb-3">Sports Supported</Text>
                <View className="flex-row flex-wrap gap-2 mb-8">
                    <View className="bg-bgSurface border border-brand px-4 py-2 rounded-full">
                        <Text className="text-brand font-bold">Football</Text>
                    </View>
                    <View className="bg-bgSurface border border-border px-4 py-2 rounded-full">
                        <Text className="text-textMuted font-bold">Cricket</Text>
                    </View>
                    <View className="bg-bgSurface border border-border px-4 py-2 rounded-full">
                        <Text className="text-textMuted font-bold">Tennis</Text>
                    </View>
                </View>

                <Button label="Submit Request" onPress={() => router.back()} size="lg" />
                <Text className="text-textMuted text-xs text-center mt-4">Our team will verify your facility and contact you within 24 hours.</Text>
            </ScrollView>
        </SafeAreaView>
    );
}
