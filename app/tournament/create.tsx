// app/tournament/create.tsx
import React, { useState } from 'react';
import { View, Text, ScrollView, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';

export default function CreateTournamentScreen() {
    const router = useRouter();
    const [name, setName] = useState('');

    const handleCreate = () => {
        Alert.alert("Coming Soon", "Tournament creation is part of the Pro tier.");
    };

    return (
        <SafeAreaView edges={['top', 'bottom']} className="flex-1 bg-bg">
            <View className="p-4 bg-bgSurface border-b border-border flex-row items-center">
                <Button label="Back" onPress={() => router.back()} variant="ghost" className="mr-4" />
                <Text className="text-textPrimary text-xl font-bold flex-1">Create Tournament</Text>
            </View>

            <ScrollView className="flex-1 p-4">
                <Input
                    label="Tournament Name"
                    placeholder="e.g. Summer League 2026"
                    value={name}
                    onChangeText={setName}
                    className="mb-6"
                />

                <Button
                    label="Continue"
                    onPress={handleCreate}
                    variant="primary"
                    size="lg"
                    fullWidth
                />
            </ScrollView>
        </SafeAreaView>
    );
}
