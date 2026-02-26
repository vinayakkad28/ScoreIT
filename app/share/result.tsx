// app/share/result.tsx
import React, { useRef } from 'react';
import { View, Text, ScrollView, TouchableOpacity, Share, Alert } from 'react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import ViewShot from 'react-native-view-shot';
import * as Sharing from 'expo-sharing';
import { Colors } from '../../constants/colors';
import { Button } from '../../components/ui/Button';
import { ResultShareCard } from '../../components/ui/ResultShareCard';
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';

export default function ResultShareScreen() {
    const router = useRouter();
    const { matchId } = useLocalSearchParams();
    const viewShotRef = useRef<ViewShot>(null);

    const handleShare = async () => {
        try {
            if (!viewShotRef.current?.capture) return;
            const uri = await viewShotRef.current.capture();

            const isAvailable = await Sharing.isAvailableAsync();
            if (isAvailable) {
                await Sharing.shareAsync(uri, {
                    dialogTitle: 'Share Match Result',
                    mimeType: 'image/png'
                });
            } else {
                Alert.alert('Sharing not available', 'Cannot share images on this device.');
            }
        } catch (e) {
            console.error(e);
            Alert.alert('Error', 'Failed to generate share image.');
        }
    };

    const shareWhatsApp = async () => {
        // Standard deep link to WhatsApp (text only due to generic deep link limits, image needs standard share sheet)
        // Could build a direct text share here
        const message = "Check out the match result on ScoreWise! 🔥";
        // We can use standard Share API for text or React Native Linking to `whatsapp://send?text=`
        await Share.share({ message });
    };

    return (
        <SafeAreaView edges={['top', 'bottom']} className="flex-1 bg-bg">
            <View className="flex-row items-center p-4 border-b border-border bg-bgSurface">
                <TouchableOpacity onPress={() => router.back()} className="p-2 -ml-2">
                    <MaterialCommunityIcons name="arrow-left" size={24} color={Colors.textPrimary} />
                </TouchableOpacity>
                <Text className="text-textPrimary text-xl font-bold ml-2">Share Result</Text>
            </View>

            <ScrollView className="flex-1 p-6 items-center">
                <Text className="text-textSecondary text-center mb-6">Choose a template to share with your network</Text>

                <ViewShot ref={viewShotRef} options={{ format: 'png', quality: 0.9 }}>
                    <ResultShareCard
                        ref={viewShotRef}
                        homeTeam={{ name: 'Arsenal FC', score: 3 }}
                        awayTeam={{ name: 'Chelsea FC', score: 1 }}
                        matchDate="18 Feb 2026"
                        venue="Emirates Stadium"
                        sportColor={Colors.football}
                    />
                </ViewShot>

                <View className="w-full mt-10 gap-4">
                    <Button
                        label="Share Image via..."
                        onPress={handleShare}
                        variant="primary"
                        size="lg"
                        leftIcon={<MaterialCommunityIcons name="export-variant" size={20} color="#fff" />}
                        fullWidth
                    />
                    <Button
                        label="Share to WhatsApp"
                        onPress={shareWhatsApp}
                        variant="outline"
                        size="lg"
                        leftIcon={<MaterialCommunityIcons name="whatsapp" size={20} color={Colors.success} />}
                        fullWidth
                    />
                </View>
            </ScrollView>
        </SafeAreaView>
    );
}
