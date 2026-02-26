// app/match/dispute/[id].tsx
import React, { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, Alert } from 'react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Colors } from '../../../constants/colors';
import { Button } from '../../../components/ui/Button';
import { Input } from '../../../components/ui/Input';
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';

export default function MatchDisputeScreen() {
    const router = useRouter();
    const { id } = useLocalSearchParams();
    const [reason, setReason] = useState('');

    const submitDispute = () => {
        Alert.alert("Dispute filed", "Our moderation team will review the match logs.", [
            { text: "OK", onPress: () => router.back() }
        ]);
    };

    return (
        <SafeAreaView edges={['top', 'bottom']} className="flex-1 bg-bg">
            <View className="flex-row items-center p-4 border-b border-border bg-bgSurface">
                <TouchableOpacity onPress={() => router.back()} className="p-2 -ml-2">
                    <MaterialCommunityIcons name="close" size={24} color={Colors.textPrimary} />
                </TouchableOpacity>
                <Text className="text-textPrimary text-xl font-bold ml-2">File Dispute</Text>
            </View>

            <ScrollView className="flex-1 p-6">
                <View className="bg-danger/10 border border-danger/30 rounded-xl p-4 mb-6">
                    <View className="flex-row items-center mb-2">
                        <MaterialCommunityIcons name="alert" size={20} color={Colors.danger} />
                        <Text className="text-danger font-bold ml-2">Scoring Issue</Text>
                    </View>
                    <Text className="text-danger/80 text-sm">Filing a false dispute will harm your team's reputation score and can lead to a ban.</Text>
                </View>

                <Input
                    label="Reason for dispute"
                    placeholder="e.g. The scorer incorrectly added 2 goals in the second half"
                    value={reason}
                    onChangeText={setReason}
                    multiline
                    numberOfLines={4}
                    className="mb-8"
                />

                <Button label="Submit Dispute" variant="danger" onPress={submitDispute} size="lg" />
            </ScrollView>
        </SafeAreaView>
    );
}
