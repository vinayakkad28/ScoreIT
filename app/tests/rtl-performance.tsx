import React from 'react';
import { View, Text, SafeAreaView, ScrollView, I18nManager } from 'react-native';
import { useTranslation } from 'react-i18next';
import { Button } from '../../components/ui/Button';

export default function PerformanceRTLExampleScreen() {
    const { t, i18n } = useTranslation();

    const toggleRTL = () => {
        const isCurrentlyRTL = I18nManager.isRTL;
        I18nManager.allowRTL(!isCurrentlyRTL);
        I18nManager.forceRTL(!isCurrentlyRTL);

        // In a real app, this ideally requires an app restart on native, 
        // or unmounting/remounting the root component
        // Expo requires reloading for RTL changes to take effect immediately
    };

    const changeLang = (lng: string) => {
        i18n.changeLanguage(lng);
    };

    return (
        <SafeAreaView className="flex-1 bg-background-dark">
            <ScrollView className="p-6">
                <Text className="text-text-primary text-2xl font-bold mb-6">
                    {t('common.welcome')}
                </Text>

                <View className="bg-surface-dark p-4 rounded-xl border border-border-dark mb-6">
                    <Text className="text-text-secondary text-sm font-semibold uppercase mb-4">Localization & RTL</Text>

                    <View className="flex-row items-center justify-between mb-4">
                        <Text className="text-text-primary">Current Language: {i18n.language.toUpperCase()}</Text>
                        <Text className="text-text-primary">RTL Active: {I18nManager.isRTL ? 'Yes' : 'No'}</Text>
                    </View>

                    <View className="flex-row gap-3">
                        <Button variant="outline" className="flex-1" onPress={() => changeLang('en')}>
                            English
                        </Button>
                        <Button variant="outline" className="flex-1" onPress={() => changeLang('ar')}>
                            Arabic
                        </Button>
                    </View>

                    <Button variant="primary" className="mt-4" onPress={toggleRTL}>
                        Toggle RTL Mode (Requires Restart)
                    </Button>
                </View>

                <View className="bg-surface-dark p-4 rounded-xl border border-border-dark">
                    <Text className="text-text-secondary text-sm font-semibold uppercase mb-4">RTL Layout Test (Flex Direction)</Text>

                    <View className="flex-row bg-surface-dark2 p-3 rounded-lg border border-border-dark items-center justify-between">
                        <View className="w-10 h-10 bg-primary-light rounded-full" />
                        <View className="flex-1 px-4">
                            <Text className="text-text-primary font-bold">Start Item</Text>
                            <Text className="text-text-secondary text-xs">This should be on the right in RTL</Text>
                        </View>
                        <View className="w-8 h-8 border border-border-dark rounded justify-center items-center">
                            <Text className="text-text-muted">End</Text>
                        </View>
                    </View>
                </View>
            </ScrollView>
        </SafeAreaView>
    );
}
