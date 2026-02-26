// components/ui/Avatar.tsx
import React, { useState } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Image } from 'expo-image';
import { Colors } from '../../constants/colors';
import { twMerge } from 'tailwind-merge';

export interface AvatarProps {
    url?: string | null;
    name: string;
    size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl' | '2xl';
    fallbackColor?: string;
    badgeType?: 'online' | 'sport';
    badgeColor?: string;
    badgeIcon?: React.ReactNode;
    className?: string;
}

const blurhash =
    '|rF?hV%2WCj[ayj[a|j[az_NaeWBj@ayfRayfQfQM{M|azj[azf6fQfQfQIpWXofj[ayj[j[fQayWCoeoeaya}j[ayfQa{oLj?j[WVj[ayayj[fQoff7azayj[ayj[j[ayofayayayj[fQj[ayayj[ayfjj[j[ayjuayj[';

const sizeMap = {
    xs: 24,
    sm: 32,
    md: 44,
    lg: 56,
    xl: 80,
    '2xl': 120,
};

export function Avatar({
    url,
    name,
    size = 'md',
    fallbackColor = Colors.brand,
    badgeType,
    badgeColor = Colors.success,
    badgeIcon,
    className,
}: AvatarProps) {
    const [error, setError] = useState(false);
    const pxSize = sizeMap[size];

    const getInitials = (nameStr: string) => {
        return nameStr
            .split(' ')
            .map((n) => n[0])
            .slice(0, 2)
            .join('')
            .toUpperCase();
    };

    const getFontSize = () => {
        switch (size) {
            case 'xs': return 'text-[10px]';
            case 'sm': return 'text-xs';
            case 'md': return 'text-base';
            case 'lg': return 'text-xl';
            case 'xl': return 'text-3xl';
            case '2xl': return 'text-5xl';
        }
    };

    const badgeSize = size === 'xs' ? 8 : size === 'sm' ? 10 : size === 'md' ? 12 : size === 'lg' ? 16 : size === 'xl' ? 24 : 32;

    return (
        <View className={twMerge("relative", className)} style={{ width: pxSize, height: pxSize }}>
            {url && !error ? (
                <Image
                    source={{ uri: url }}
                    style={{ width: pxSize, height: pxSize, borderRadius: pxSize / 2 }}
                    placeholder={blurhash}
                    contentFit="cover"
                    transition={200}
                    onError={() => setError(true)}
                />
            ) : (
                <View
                    style={{ width: pxSize, height: pxSize, borderRadius: pxSize / 2, backgroundColor: fallbackColor }}
                    className="items-center justify-center"
                >
                    <Text className={`font-bold text-white ${getFontSize()}`}>
                        {getInitials(name)}
                    </Text>
                </View>
            )}

            {badgeType === 'online' && (
                <View
                    className="absolute bottom-0 right-0 rounded-full border-2 border-bg"
                    style={{ width: badgeSize, height: badgeSize, backgroundColor: badgeColor }}
                />
            )}

            {badgeType === 'sport' && (
                <View
                    className="absolute bottom-0 right-[-4px] rounded-full border-2 border-bg items-center justify-center bg-bgSurface"
                    style={{ width: badgeSize + 4, height: badgeSize + 4 }}
                >
                    <View style={{ width: badgeSize, height: badgeSize, borderRadius: badgeSize / 2, backgroundColor: badgeColor }} className="items-center justify-center">
                        {badgeIcon}
                    </View>
                </View>
            )}
        </View>
    );
}

/* 
Storybook Test Render:
<Avatar name="John Doe" url="https://i.pravatar.cc/300" size="lg" badgeType="online" />
*/
