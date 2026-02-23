import React, { useState } from 'react';
import { View, Text, SafeAreaView, ScrollView, TouchableOpacity } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { Input } from '../../components/ui/Input';
import { Button } from '../../components/ui/Button';

export default function TeamCreateScreen() {
    const [isSubmitting, setIsSubmitting] = useState(false);

    const handleCreate = () => {
        setIsSubmitting(true);
        setTimeout(() => {
            setIsSubmitting(false);
            router.back();
        }, 1000);
    };

    return (
        <SafeAreaView className="flex-1 bg-background-dark">
            <View className="flex-row items-center px-4 py-3 border-b border-border-dark">
                <TouchableOpacity onPress={() => router.back()} className="p-2 -ml-2">
                    <MaterialCommunityIcons name="arrow-left" size={24} color="#ffffff" />
                </TouchableOpacity>
                <Text className="text-text-primary font-bold text-lg flex-1 ml-2">Create Team</Text>
            </View>

            <ScrollView className="flex-1 px-6 py-4">
                <View className="items-center mb-8">
                    <TouchableOpacity className="w-24 h-24 rounded-full bg-surface-dark border-2 border-border-dark items-center justify-center border-dashed">
                        <MaterialCommunityIcons name="camera-plus" size={32} color="#64748B" />
                        <Text className="text-text-secondary text-xs mt-1">Upload Logo</Text>
                    </TouchableOpacity>
                </View>

                <Input label="Team Name" placeholder="e.g. Manchester United" />
                <Input label="Short Name" placeholder="e.g. MUN" maxLength={4} />

                <Text className="text-text-secondary text-sm font-medium mb-1.5 mt-2">Sport</Text>
                <TouchableOpacity className="flex-row items-center justify-between border border-border-dark bg-surface-dark rounded-md p-3 mb-6">
                    <Text className="text-text-primary text-[15px]">Football</Text>
                    <MaterialCommunityIcons name="chevron-down" size={20} color="#94A3B8" />
                </TouchableOpacity>

                <View className="flex-row gap-4 mb-8">
                    <View className="flex-1">
                        <Text className="text-text-secondary text-sm font-medium mb-1.5">Primary Color</Text>
                        <View className="h-12 rounded-md bg-[#EF4444] border border-border-dark items-center justify-center">
                            <Text className="text-white font-bold">#EF4444</Text>
                        </View>
                    </View>
                    <View className="flex-1">
                        <Text className="text-text-secondary text-sm font-medium mb-1.5">Secondary Color</Text>
                        <View className="h-12 rounded-md bg-[#FACC15] border border-border-dark items-center justify-center">
                            <Text className="text-black font-bold">#FACC15</Text>
                        </View>
                    </View>
                </View>

                <Button variant="primary" size="lg" onPress={handleCreate} isLoading={isSubmitting}>
                    Create Team
                </Button>
            </ScrollView>
        </SafeAreaView>
    );
}
