// app/scout/[id].tsx
import React from 'react';
import { View, Text, ScrollView, TouchableOpacity, Alert } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Colors } from '../../constants/colors';
import { Avatar } from '../../components/ui/Avatar';
import { Button } from '../../components/ui/Button';
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';

export default function ScoutProfileScreen() {
    const { id } = useLocalSearchParams();
    const router = useRouter();

    return (
        <SafeAreaView edges={['top']} className="flex-1 bg-bg">
            <View className="flex-row items-center p-4 border-b border-border bg-bgSurface">
                <TouchableOpacity onPress={() => router.back()} className="p-2 -ml-2">
                    <MaterialCommunityIcons name="arrow-left" size={24} color={Colors.textPrimary} />
                </TouchableOpacity>
                <Text className="text-textPrimary font-bold text-lg ml-2 flex-1">Scout Profile</Text>
            </View>

            <ScrollView className="flex-1">
                <View className="items-center py-6 bg-bgSurface border-b border-border">
                    <Avatar name="Coach Carter" size="xl" />
                    <Text className="text-textPrimary text-2xl font-bold mt-4">Coach Carter</Text>
                    <Text className="text-brandLight font-semibold text-sm">Head Coach • State University</Text>

                    <View className="flex-row items-center mt-2 bg-brand/10 px-3 py-1 rounded-full border border-brand/30">
                        <MaterialCommunityIcons name="clipboard-account" size={16} color={Colors.brand} />
                        <Text className="text-brand font-bold text-xs ml-1">Verified Recruiter</Text>
                    </View>
                </View>

                <View className="p-4 px-6 mt-4 gap-4">
                    <Button
                        label="Request Tryout Evaluation"
                        variant="primary"
                        onPress={() => Alert.alert('Request Sent', 'Your tryout request has been submitted. The scout will review your profile and get back to you.')}
                        fullWidth
                    />
                    <Button
                        label="Send Message"
                        variant="outline"
                        onPress={() => Alert.alert('Coming Soon', 'Direct messaging will be available in a future update.')}
                        fullWidth
                        leftIcon={<MaterialCommunityIcons name="chat" size={18} color={Colors.textPrimary} />}
                    />
                </View>

                <View className="p-4 mt-2">
                    <Text className="text-textPrimary font-bold text-lg mb-4">Seeking Athletes</Text>
                    <View className="bg-bgSurface border border-border rounded-xl p-4">
                        <Text className="text-textPrimary font-semibold mb-2">U18 Football - Central Midfielder</Text>
                        <Text className="text-textSecondary text-sm">Looking for high stamina box-to-box CM for the upcoming regional division.</Text>
                    </View>
                </View>
            </ScrollView>
        </SafeAreaView>
    );
}
