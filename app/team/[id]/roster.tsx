import React from 'react';
import { View, Text, SafeAreaView, ScrollView, TouchableOpacity } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { router, useLocalSearchParams } from 'expo-router';
import { Button } from '../../../components/ui/Button';

export default function RosterManagementScreen() {
    const { id } = useLocalSearchParams();

    const mockPlayers = [
        { id: '1', name: 'John Doe', number: '10', position: 'Forward' },
        { id: '2', name: 'Jane Smith', number: '7', position: 'Midfielder' },
        { id: '3', name: 'Mike Johnson', number: '1', position: 'Goalkeeper' },
    ];

    return (
        <SafeAreaView className="flex-1 bg-background-dark">
            <View className="flex-row items-center justify-between px-4 py-3 border-b border-border-dark">
                <View className="flex-row items-center">
                    <TouchableOpacity onPress={() => router.back()} className="p-2 -ml-2">
                        <MaterialCommunityIcons name="arrow-left" size={24} color="#ffffff" />
                    </TouchableOpacity>
                    <Text className="text-text-primary font-bold text-lg ml-2">Team Roster</Text>
                </View>
                <TouchableOpacity>
                    <MaterialCommunityIcons name="account-plus" size={24} color="#3B82F6" />
                </TouchableOpacity>
            </View>

            <ScrollView className="flex-1">
                <View className="p-4 flex-row justify-between items-center bg-surface-dark border-b border-border-dark">
                    <Text className="text-text-secondary font-medium">3 Players</Text>
                    <TouchableOpacity className="flex-row items-center">
                        <MaterialCommunityIcons name="filter-variant" size={20} color="#94A3B8" />
                        <Text className="text-text-secondary ml-1">Filter</Text>
                    </TouchableOpacity>
                </View>

                {mockPlayers.map(player => (
                    <View key={player.id} className="flex-row items-center justify-between p-4 border-b border-border-dark">
                        <View className="flex-row items-center flex-1">
                            <View className="w-10 h-10 rounded-full bg-surface-dark2 items-center justify-center mr-3 border border-border-dark">
                                <Text className="text-text-primary font-bold">{player.number}</Text>
                            </View>
                            <View>
                                <Text className="text-text-primary font-bold text-[16px]">{player.name}</Text>
                                <Text className="text-text-secondary text-sm">{player.position}</Text>
                            </View>
                        </View>
                        <TouchableOpacity className="p-2">
                            <MaterialCommunityIcons name="dots-horizontal" size={24} color="#64748B" />
                        </TouchableOpacity>
                    </View>
                ))}

                <View className="p-6 items-center">
                    <Button
                        variant="outline"
                        label="Invite Players via Link"
                        className="w-full"
                        onPress={() => {}}
                        leftIcon={<MaterialCommunityIcons name="link-variant" size={20} color="#fff" />}
                    />
                </View>
            </ScrollView>
        </SafeAreaView>
    );
}
