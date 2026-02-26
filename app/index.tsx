import { Redirect } from 'expo-router';
import { useAuth } from '../hooks/useAuth';
import { View, ActivityIndicator } from 'react-native';
import { Colors } from '../constants/colors';

export default function Index() {
    const { session, initialized } = useAuth();

    if (!initialized) {
        return (
            <View className="flex-1 items-center justify-center bg-bg">
                <ActivityIndicator color={Colors.brand} />
            </View>
        );
    }

    if (session) {
        return <Redirect href="/(tabs)" />;
    }

    return <Redirect href="/(auth)/welcome" />;
}
