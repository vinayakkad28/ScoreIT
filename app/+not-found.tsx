import { Link, Stack } from 'expo-router';
import { View, Text } from 'react-native';
import { Colors } from '../constants/colors';

export default function NotFoundScreen() {
    return (
        <>
            <Stack.Screen options={{ title: 'Oops!' }} />
            <View className="flex-1 items-center justify-center p-5 bg-bg">
                <Text className="text-xl font-bold text-textPrimary">This screen doesn't exist.</Text>
                <Link href="/" className="mt-4 p-4">
                    <Text className="text-sm text-brandLight">Go to home screen!</Text>
                </Link>
            </View>
        </>
    );
}
