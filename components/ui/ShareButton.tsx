import React from 'react';
import { Share, TouchableOpacity, Alert } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { twMerge } from 'tailwind-merge';

interface ShareButtonProps {
    title: string;
    message: string;
    url?: string;
    className?: string;
    iconColor?: string;
    iconSize?: number;
}

export function ShareButton({ title, message, url, className, iconColor = "#ffffff", iconSize = 24 }: ShareButtonProps) {
    const handleShare = async () => {
        try {
            const result = await Share.share({
                message: `${message}${url ? `\n\n${url}` : ''}`,
                title: title,
                url: url // iOS only
            });

            if (result.action === Share.sharedAction) {
                if (result.activityType) {
                    // shared with activity type of result.activityType
                } else {
                    // shared
                }
            } else if (result.action === Share.dismissedAction) {
                // dismissed
            }
        } catch (error: any) {
            Alert.alert('Error', error.message);
        }
    };

    return (
        <TouchableOpacity
            onPress={handleShare}
            className={twMerge("p-2", className)}
        >
            <MaterialCommunityIcons name="share-variant" size={iconSize} color={iconColor} />
        </TouchableOpacity>
    );
}
