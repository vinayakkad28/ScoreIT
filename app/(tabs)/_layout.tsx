// app/(tabs)/_layout.tsx
import { useEffect } from 'react';
import { View, ActivityIndicator } from 'react-native';
import { Tabs, useRouter } from 'expo-router';
import { TabBar } from '../../components/ui/TabBar';
import { Colors } from '../../constants/colors';
import { useAuthStore } from '../../stores/authStore';

export default function TabLayout() {
    const { session, initialized } = useAuthStore();
    const router = useRouter();

    useEffect(() => {
        if (!initialized) return;
        if (!session) {
            router.replace('/(auth)/welcome' as any);
        }
    }, [session, initialized]);

    if (!initialized || !session) {
        return (
            <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: Colors.bg }}>
                <ActivityIndicator color={Colors.brand} />
            </View>
        );
    }

    return (
        <Tabs
            tabBar={(props) => <TabBar {...props} />}
            screenOptions={{
                headerShown: false,
                sceneStyle: { backgroundColor: Colors.bg }
            }}
        >
            <Tabs.Screen
                name="index"
                options={{
                    title: 'Home',
                }}
            />
            <Tabs.Screen
                name="explore"
                options={{
                    title: 'Explore',
                }}
            />
            <Tabs.Screen
                name="scoring_center"
                options={{
                    title: 'Score',
                }}
            />
            <Tabs.Screen
                name="my-sports"
                options={{
                    title: 'My Sports',
                }}
            />
            <Tabs.Screen
                name="profile"
                options={{
                    title: 'Profile',
                }}
            />
        </Tabs>
    );
}
