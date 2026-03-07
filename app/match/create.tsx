// app/match/create.tsx
import React, { useState } from 'react';
import { View, Text, ScrollView, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';
import { supabase } from '../../lib/supabase';
import { useAuth } from '../../hooks/useAuth';
import { Sports } from '../../constants/sports';
import { SportChip } from '../../components/ui/SportChip';

export default function CreateMatchScreen() {
    const router = useRouter();
    const { session } = useAuth();

    const [activeSport, setActiveSport] = useState<string>('football');
    const [homeTeam, setHomeTeam] = useState('');
    const [awayTeam, setAwayTeam] = useState('');
    const [venue, setVenue] = useState('');
    const [loading, setLoading] = useState(false);

    const handleCreate = async () => {
        if (!homeTeam || !awayTeam) {
            Alert.alert('Error', 'Please enter both team names.');
            return;
        }

        setLoading(true);

        // Get the sport ID from the active slug
        const { data: sportData } = await supabase.from('sports').select('id, config').eq('slug', activeSport).single();

        if (!sportData) {
            Alert.alert('Error', 'Selected sport configuration not found.');
            setLoading(false);
            return;
        }

        // Create teams (created_by required for ownership/RLS)
        const { data: home, error: homeErr } = await supabase
            .from('teams')
            .insert({ name: homeTeam, sport_id: sportData.id, created_by: session!.user.id })
            .select('id')
            .single();

        const { data: away, error: awayErr } = await supabase
            .from('teams')
            .insert({ name: awayTeam, sport_id: sportData.id, created_by: session!.user.id })
            .select('id')
            .single();

        if (homeErr || awayErr || !home || !away) {
            Alert.alert('Error', 'Failed to create teams. ' + (homeErr?.message ?? awayErr?.message ?? ''));
            setLoading(false);
            return;
        }

        // Create the match — is_public:true so RLS allows it to appear on home feed
        const { data: match, error } = await supabase.from('events').insert({
            sport_id: sportData.id,
            type: 'friendly',
            status: 'upcoming',
            home_team_id: home.id,
            away_team_id: away.id,
            created_by: session!.user.id,
            venue: venue || null,
            is_public: true,
        }).select('id').single();

        setLoading(false);

        if (error) {
            Alert.alert('Error', error.message);
        } else {
            router.replace(`/match/live/${match.id}`);
        }
    };

    return (
        <SafeAreaView edges={['top', 'bottom']} className="flex-1 bg-bg">
            <View className="p-4 bg-bgSurface border-b border-border flex-row items-center">
                <Button label="Back" onPress={() => router.back()} variant="ghost" className="mr-4" />
                <Text className="text-textPrimary text-xl font-bold flex-1">Create Match</Text>
            </View>

            <ScrollView className="flex-1 p-4">
                <Text className="text-textSecondary text-sm mb-3">Select Sport</Text>
                <ScrollView horizontal showsHorizontalScrollIndicator={false} className="mb-6 -mx-4 px-4 h-12">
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

                <Text className="text-textSecondary text-sm mb-3 mt-4">Match Details</Text>

                <View className="bg-bgSurface p-4 rounded-xl border border-border mb-6">
                    <Input
                        label="Home Team"
                        placeholder="e.g. Manchester Red"
                        value={homeTeam}
                        onChangeText={setHomeTeam}
                    />
                    <View className="items-center my-2"><Text className="text-textMuted font-bold uppercase tracking-widest text-xs">VS</Text></View>
                    <Input
                        label="Away Team"
                        placeholder="e.g. London Blue"
                        value={awayTeam}
                        onChangeText={setAwayTeam}
                    />
                </View>

                <Input
                    label="Venue / Ground (Optional)"
                    placeholder="e.g. Central Park Pitch 1"
                    value={venue}
                    onChangeText={setVenue}
                    className="mb-8"
                />

                <Button
                    label="Create & Start Scorer"
                    onPress={handleCreate}
                    variant="primary"
                    size="lg"
                    isLoading={loading}
                    fullWidth
                />
            </ScrollView>
        </SafeAreaView>
    );
}
