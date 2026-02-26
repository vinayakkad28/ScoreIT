// components/ui/TabBar.tsx
import React from 'react';
import { View, TouchableOpacity, Text } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { BottomTabBarProps } from '@react-navigation/bottom-tabs';
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import { Colors } from '../../constants/colors';

export function TabBar({ state, descriptors, navigation }: BottomTabBarProps) {
    return (
        <SafeAreaView edges={['bottom']} className="bg-bgSurface border-t border-border">
            <View className="flex-row items-center justify-around h-16 bg-bgSurface px-2">
                {state.routes.map((route, index) => {
                    const { options } = descriptors[route.key];

                    let label = options.tabBarLabel !== undefined
                        ? options.tabBarLabel
                        : options.title !== undefined
                            ? options.title
                            : route.name;

                    const isFocused = state.index === index;

                    const getIconName = (): keyof typeof MaterialCommunityIcons.glyphMap => {
                        switch (route.name) {
                            case 'index': return 'home-outline';
                            case 'explore': return 'compass-outline';
                            case 'scoring_center': return 'plus'; // center tab
                            case 'my-sports': return 'trophy-outline';
                            case 'profile': return 'account-outline';
                            default: return 'circle';
                        }
                    };

                    const isCenterTab = route.name === 'scoring_center';

                    const onPress = () => {
                        const event = navigation.emit({
                            type: 'tabPress',
                            target: route.key,
                            canPreventDefault: true,
                        });

                        if (!isFocused && !event.defaultPrevented) {
                            navigation.navigate(route.name, route.params);
                        }
                    };

                    const onLongPress = () => {
                        navigation.emit({
                            type: 'tabLongPress',
                            target: route.key,
                        });
                    };

                    if (isCenterTab) {
                        return (
                            <TouchableOpacity
                                key={route.key}
                                accessibilityRole="button"
                                accessibilityState={isFocused ? { selected: true } : {}}
                                accessibilityLabel={options.tabBarAccessibilityLabel}
                                onPress={onPress}
                                onLongPress={onLongPress}
                                activeOpacity={0.8}
                                className="w-14 h-14 rounded-full bg-brand items-center justify-center -mt-6 border-4 border-bg shadow-lg dropdown-shadow"
                            >
                                <MaterialCommunityIcons name="plus" size={28} color="#fff" />
                            </TouchableOpacity>
                        );
                    }

                    return (
                        <TouchableOpacity
                            key={route.key}
                            accessibilityRole="button"
                            accessibilityState={isFocused ? { selected: true } : {}}
                            accessibilityLabel={options.tabBarAccessibilityLabel}
                            onPress={onPress}
                            onLongPress={onLongPress}
                            className="flex-1 items-center justify-center p-2"
                        >
                            <MaterialCommunityIcons
                                name={getIconName()}
                                size={24}
                                color={isFocused ? Colors.brandLight : Colors.textMuted}
                            />
                            {isFocused && (
                                <Text className="text-brandLight text-[10px] font-bold mt-1 tracking-wide">
                                    {label as string}
                                </Text>
                            )}
                        </TouchableOpacity>
                    );
                })}
            </View>
        </SafeAreaView>
    );
}
