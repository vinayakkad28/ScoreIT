// components/ui/EmptyState.tsx
import React from 'react';
import { View, Text } from 'react-native';
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import { Button } from './Button';
import { Colors } from '../../constants/colors';

export interface EmptyStateProps {
    iconName?: keyof typeof MaterialCommunityIcons.glyphMap;
    title: string;
    subtitle?: string;
    buttonLabel?: string;
    onButtonPress?: () => void;
}

export function EmptyState({
    iconName = 'folder-open-outline',
    title,
    subtitle,
    buttonLabel,
    onButtonPress
}: EmptyStateProps) {
    return (
        <View className="flex-1 items-center justify-center p-6 py-12">
            <View className="w-16 h-16 rounded-full bg-bgElevated items-center justify-center mb-4 border border-border">
                <MaterialCommunityIcons name={iconName} size={32} color={Colors.textMuted} />
            </View>

            <Text className="text-textPrimary text-lg font-bold text-center mb-2">
                {title}
            </Text>

            {subtitle && (
                <Text className="text-textSecondary text-sm text-center mb-6 px-4">
                    {subtitle}
                </Text>
            )}

            {buttonLabel && onButtonPress && (
                <Button
                    label={buttonLabel}
                    onPress={onButtonPress}
                    variant="primary"
                />
            )}
        </View>
    );
}

/* 
Storybook Test Render:
<EmptyState 
  iconName="trophy-broken" 
  title="No Matches Found" 
  subtitle="Be the first to score a match here."
  buttonLabel="Create Match"
  onButtonPress={() => {}}
/>
*/
