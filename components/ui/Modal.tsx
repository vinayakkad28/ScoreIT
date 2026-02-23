import React from 'react';
import { Modal as RNModal, View, Text, TouchableOpacity, ScrollView, ModalProps as RNModalProps } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { twMerge } from 'tailwind-merge';

interface ModalProps extends RNModalProps {
    isVisible: boolean;
    onClose: () => void;
    title?: string;
    children: React.ReactNode;
    footer?: React.ReactNode;
    className?: string;
}

export function Modal({ isVisible, onClose, title, children, footer, className, ...props }: ModalProps) {
    return (
        <RNModal
            visible={isVisible}
            transparent
            animationType="fade"
            onRequestClose={onClose}
            {...props}
        >
            <View className="flex-1 justify-center items-center bg-black/60 px-4">
                <View className={twMerge("w-full max-h-[85%] bg-surface-dark rounded-xl overflow-hidden border border-border-dark shadow-lg shadow-black/50", className)}>

                    {/* Header */}
                    <View className="flex-row items-center justify-between px-4 py-4 border-b border-border-dark">
                        <Text className="text-text-primary text-[18px] font-semibold">{title || ''}</Text>
                        <TouchableOpacity onPress={onClose} hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}>
                            <MaterialCommunityIcons name="close" size={24} color="#94A3B8" />
                        </TouchableOpacity>
                    </View>

                    {/* Body */}
                    <ScrollView className="px-4 py-4 flex-grow-0" automaticallyAdjustKeyboardInsets>
                        {children}
                    </ScrollView>

                    {/* Footer */}
                    {footer && (
                        <View className="px-4 py-4 border-t border-border-dark bg-surface-dark2">
                            {footer}
                        </View>
                    )}
                </View>
            </View>
        </RNModal>
    );
}
