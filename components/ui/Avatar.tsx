import React from 'react';
import { View, Text } from 'react-native';
import { Image } from 'expo-image';
import { twMerge } from 'tailwind-merge';

interface AvatarProps {
    url?: string | null;
    name?: string;
    size?: number;
    className?: string;
}

export function Avatar({ url, name = '?', size = 48, className }: AvatarProps) {
    const fallbackInitial = name ? name.charAt(0).toUpperCase() : '?';

    return (
        <View
            className={twMerge('rounded-full bg-surface-dark2 items-center justify-center border border-border-dark overflow-hidden', className)}
            style={{ width: size, height: size }}
        >
            {url ? (
                <Image
                    source={{ uri: url }}
                    style={{ width: size, height: size }}
                    contentFit="cover"
                />
            ) : (
                <Text className="text-text-secondary font-bold" style={{ fontSize: size * 0.4 }}>
                    {fallbackInitial}
                </Text>
            )}
        </View>
    );
}
