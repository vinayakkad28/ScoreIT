import React from 'react';
import { View, Text, SafeAreaView, ScrollView, TouchableOpacity } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { Card } from '../../components/ui/Card';

export default function FixturesManagementScreen() {
    return (
        <SafeAreaView className="flex-1 bg-background-dark">
            <View className="flex-row items-center justify-between px-4 py-3 border-b border-border-dark">
                <View className="flex-row items-center">
                    <TouchableOpacity onPress={() => router.back()} className="p-2 -ml-2">
                        <MaterialCommunityIcons name="arrow-left" size={24} color="#ffffff" />
                    </TouchableOpacity>
                    <Text className="text-text-primary font-bold text-lg ml-2">Fixtures & Results</Text>
                </View>
                <TouchableOpacity>
                    <MaterialCommunityIcons name="plus-circle-outline" size={24} color="#3B82F6" />
                </TouchableOpacity>
            </View>

            <View className="flex-row border-b border-border-dark bg-surface-dark">
                <TouchableOpacity className="flex-1 p-4 border-b-2 border-primary-light">
                    <Text className="text-primary-light font-bold text-center">Upcoming</Text>
                </TouchableOpacity>
                <TouchableOpacity className="flex-1 p-4 border-b-2 border-transparent">
                    <Text className="text-text-secondary font-medium text-center">Past</Text>
                </TouchableOpacity>
            </View>

            <ScrollView className="flex-1 p-4">
                {/* Mock Match */}
                <Text className="text-text-secondary font-semibold uppercase text-xs mb-3">Matchday 5 • Tomorrow</Text>
                <Card className="p-4 mb-6">
                    <View className="flex-row justify-between items-center px-2">
                        <View className="items-center flex-1">
                            <MaterialCommunityIcons name="shield-half-full" size={32} color="#3B82F6" className="mb-2" />
                            <Text className="text-text-primary font-bold text-sm">Team A</Text>
                        </View>
                        <View className="items-center border border-border-dark bg-surface-dark2 px-3 py-1 rounded">
                            <Text className="text-text-primary font-bold text-lg">14:00</Text>
                        </View>
                        <View className="items-center flex-1">
                            <MaterialCommunityIcons name="shield-half-full" size={32} color="#EAB308" className="mb-2" />
                            <Text className="text-text-primary font-bold text-sm">Team B</Text>
                        </View>
                    </View>
                    <View className="mt-4 pt-3 border-t border-border-dark flex-row justify-end">
                        <TouchableOpacity className="flex-row items-center bg-primary-light/10 px-3 py-1.5 rounded">
                            <MaterialCommunityIcons name="pencil" size={16} color="#3B82F6" className="mr-1" />
                            <Text className="text-primary-light font-medium text-xs">Edit Match</Text>
                        </TouchableOpacity>
                    </View>
                </Card>
            </ScrollView>
        </SafeAreaView>
    );
}
