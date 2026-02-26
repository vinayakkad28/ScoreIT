// components/ui/SearchBar.tsx
import React, { useState, useEffect } from 'react';
import { View, TextInput, TouchableOpacity, StyleSheet } from 'react-native';
import Animated, { useAnimatedStyle, useSharedValue, withTiming } from 'react-native-reanimated';
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import { Colors } from '../../constants/colors';
import { twMerge } from 'tailwind-merge';

export interface SearchBarProps {
    value: string;
    onChangeText: (text: string) => void;
    placeholder?: string;
    className?: string;
}

export function SearchBar({ value, onChangeText, placeholder = 'Search...', className }: SearchBarProps) {
    const [internalValue, setInternalValue] = useState(value);
    const [isFocused, setIsFocused] = useState(false);
    const widthAnim = useSharedValue(0.9);

    // Debounce logic
    useEffect(() => {
        const handler = setTimeout(() => {
            onChangeText(internalValue);
        }, 300);
        return () => clearTimeout(handler);
    }, [internalValue, onChangeText]);

    // Update internal value if prop changes externally
    useEffect(() => {
        setInternalValue(value);
    }, [value]);

    const animatedStyle = useAnimatedStyle(() => ({
        transform: [{ scaleX: widthAnim.value }],
        width: '100%',
    }));

    const handleFocus = () => {
        setIsFocused(true);
        widthAnim.value = withTiming(1, { duration: 200 });
    };

    const handleBlur = () => {
        setIsFocused(false);
        if (!internalValue) {
            widthAnim.value = withTiming(0.95, { duration: 200 });
        }
    };

    const clearText = () => {
        setInternalValue('');
        onChangeText('');
    };

    const getContainerStyles = () => {
        let base = "flex-row items-center border rounded-lg bg-bgInput px-3 h-[44px]";
        if (isFocused) {
            base += " border-brand bg-bgElevated shadow-md";
        } else {
            base += " border-border";
        }
        return twMerge(base, className);
    };

    return (
        <Animated.View style={[{ transformOrigin: 'center' }, isFocused ? { width: '100%' } : animatedStyle] as any}>
            <View className={getContainerStyles()}>
                <MaterialCommunityIcons name="magnify" size={20} color={isFocused ? Colors.brandLight : Colors.textMuted} />

                <TextInput
                    value={internalValue}
                    onChangeText={setInternalValue}
                    onFocus={handleFocus}
                    onBlur={handleBlur}
                    placeholder={placeholder}
                    placeholderTextColor={Colors.textMuted}
                    className="flex-1 text-textPrimary text-base ml-2 pb-1 pt-1"
                    returnKeyType="search"
                    autoCorrect={false}
                    autoCapitalize="none"
                />

                {internalValue.length > 0 && (
                    <TouchableOpacity onPress={clearText} hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}>
                        <MaterialCommunityIcons name="close-circle" size={18} color={Colors.textMuted} />
                    </TouchableOpacity>
                )}
            </View>
        </Animated.View>
    );
}
