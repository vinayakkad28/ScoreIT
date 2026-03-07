// app/discover/grounds.tsx
import React, { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, Alert, ActivityIndicator } from 'react-native';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useQuery } from '@tanstack/react-query';
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import { Colors } from '../../constants/colors';
import { SearchBar } from '../../components/ui/SearchBar';
import { EmptyState } from '../../components/ui/EmptyState';
import { Button } from '../../components/ui/Button';
import { supabase } from '../../lib/supabase';

export default function GroundsScreen() {
    const router = useRouter();
    const [search, setSearch] = useState('');

    const { data: grounds, isLoading } = useQuery({
        queryKey: ['grounds', search],
        queryFn: async () => {
            let query = supabase
                .from('grounds')
                .select('id, name, description, price_per_hour, sport_ids, verified')
                .order('verified', { ascending: false })
                .limit(20);
            if (search.trim().length >= 2) {
                query = query.ilike('name', `%${search}%`);
            }
            const { data, error } = await query;
            if (error) throw error;
            return data;
        },
    });

    return (
        <SafeAreaView edges={['top']} className="flex-1 bg-bg">
            <View className="flex-row items-center p-4 border-b border-border bg-bgSurface justify-between">
                <View className="flex-row items-center">
                    <TouchableOpacity onPress={() => router.back()} className="p-2 -ml-2">
                        <MaterialCommunityIcons name="arrow-left" size={24} color={Colors.textPrimary} />
                    </TouchableOpacity>
                    <Text className="text-textPrimary text-xl font-bold ml-2">Book a Ground</Text>
                </View>
                <Button
                    label="Map View"
                    variant="ghost"
                    size="sm"
                    leftIcon={<MaterialCommunityIcons name="map" size={16} color={Colors.textPrimary} />}
                    onPress={() => Alert.alert('Map View', 'Interactive map view coming in a future update.')}
                />
            </View>

            <View className="p-4 bg-bgSurface border-b border-border">
                <SearchBar value={search} onChangeText={setSearch} placeholder="Search turfs, grounds, stadiums..." />
            </View>

            <ScrollView className="flex-1 pt-4 px-4">
                {isLoading && (
                    <View className="items-center py-10">
                        <ActivityIndicator color={Colors.brand} />
                    </View>
                )}

                {!isLoading && !grounds?.length && (
                    <EmptyState
                        iconName="map-marker-off"
                        title="No grounds found"
                        subtitle="Try a different search or check back later."
                    />
                )}

                {grounds?.map(ground => (
                    <TouchableOpacity
                        key={ground.id}
                        className="bg-bgSurface border border-border rounded-xl mb-4 overflow-hidden"
                        onPress={() => router.push(`/discover/ground/${ground.id}` as any)}
                        activeOpacity={0.7}
                    >
                        {/* Placeholder image area */}
                        <View className="h-36 bg-bgElevated items-center justify-center">
                            <MaterialCommunityIcons name="map-marker-radius" size={48} color={Colors.textMuted} />
                        </View>
                        <View className="p-4">
                            <View className="flex-row justify-between items-start mb-1">
                                <Text className="text-textPrimary font-bold text-base flex-1" numberOfLines={1}>
                                    {ground.name}
                                </Text>
                                {ground.verified && (
                                    <View className="flex-row items-center ml-2 bg-success/10 px-2 py-0.5 rounded border border-success/30">
                                        <MaterialCommunityIcons name="check-decagram" size={12} color={Colors.success} />
                                        <Text className="text-success text-xs font-bold ml-1">Verified</Text>
                                    </View>
                                )}
                            </View>
                            {ground.description ? (
                                <Text className="text-textSecondary text-sm mb-2" numberOfLines={2}>
                                    {ground.description}
                                </Text>
                            ) : null}
                            <View className="flex-row items-center justify-between">
                                <Text className="text-brandLight font-bold">
                                    {ground.price_per_hour
                                        ? `₹${ground.price_per_hour}/hr`
                                        : 'Price on request'}
                                </Text>
                                {(ground.sport_ids as string[] | null)?.slice(0, 3).map((s: string) => (
                                    <View key={s} className="bg-bgElevated px-2 py-0.5 rounded">
                                        <Text className="text-textMuted text-xs capitalize">{s.replace('_', ' ')}</Text>
                                    </View>
                                ))}
                            </View>
                        </View>
                    </TouchableOpacity>
                ))}

                <View className="h-8" />
            </ScrollView>
        </SafeAreaView>
    );
}
