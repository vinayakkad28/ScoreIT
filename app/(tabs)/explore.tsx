import React, { useState } from 'react';
import { View, Text, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { SearchBar } from '../../components/ui/SearchBar';
import { SportChip } from '../../components/ui/SportChip';
import { Colors } from '../../constants/colors';
import { Sports } from '../../constants/sports';

export default function ExploreScreen() {
    const [search, setSearch] = useState('');
    const [activeSport, setActiveSport] = useState<string | null>(null);

    return (
        <SafeAreaView edges={['top']} className="flex-1 bg-bg">
            <View className="p-4 bg-bgSurface border-b border-border">
                <Text className="text-textPrimary text-2xl font-bold mb-4">Explore</Text>
                <SearchBar value={search} onChangeText={setSearch} placeholder="Search teams, players, tournaments..." />

                <ScrollView horizontal showsHorizontalScrollIndicator={false} className="mt-4 -mx-4 px-4">
                    <SportChip
                        label="All Sports"
                        color={Colors.brand}
                        isActive={activeSport === null}
                        onPress={() => setActiveSport(null)}
                        className="mr-2"
                    />
                    {Object.values(Sports).map(sport => (
                        <SportChip
                            key={sport.slug}
                            label={sport.name}
                            color={sport.color}
                            isActive={activeSport === sport.slug}
                            onPress={() => setActiveSport(sport.slug)}
                            className="mr-2"
                        />
                    ))}
                    <View className="w-4" />
                </ScrollView>
            </View>

            <ScrollView className="flex-1 px-4 py-6">
                <Text className="text-textSecondary text-center mt-10">Use the search bar to find athletes and teams globally.</Text>
            </ScrollView>
        </SafeAreaView>
    );
}
