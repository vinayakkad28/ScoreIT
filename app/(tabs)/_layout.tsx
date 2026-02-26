// app/(tabs)/_layout.tsx
import { Tabs } from 'expo-router';
import { TabBar } from '../../components/ui/TabBar';
import { Colors } from '../../constants/colors';

export default function TabLayout() {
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
