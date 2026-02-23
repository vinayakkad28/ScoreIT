import React from 'react';
import { View, Text, TouchableOpacity, ScrollView } from 'react-native';
import { Modal } from '../ui/Modal';
import { MaterialCommunityIcons } from '@expo/vector-icons';

interface Player {
    id: string;
    name: string;
    number?: string;
}

interface PlayerSelectModalProps {
    isVisible: boolean;
    onClose: () => void;
    players: Player[];
    title: string;
    onSelectPlayer: (player: Player) => void;
}

export function PlayerSelectModal({ isVisible, onClose, players, title, onSelectPlayer }: PlayerSelectModalProps) {
    return (
        <Modal isVisible={isVisible} onClose={onClose} title={title}>
            <View className="w-full">
                {players.length === 0 ? (
                    <View className="py-8 items-center">
                        <Text className="text-text-secondary text-center">No players available on roster.</Text>
                    </View>
                ) : (
                    players.map(player => (
                        <TouchableOpacity
                            key={player.id}
                            className="flex-row items-center p-4 border-b border-border-dark"
                            onPress={() => {
                                onSelectPlayer(player);
                                onClose();
                            }}
                        >
                            <View className="w-10 h-10 rounded-full bg-surface-dark2 border border-border-dark items-center justify-center mr-4">
                                {player.number ? (
                                    <Text className="text-text-primary font-bold">{player.number}</Text>
                                ) : (
                                    <MaterialCommunityIcons name="account" size={20} color="#94A3B8" />
                                )}
                            </View>
                            <Text className="text-text-primary font-medium text-[16px]">{player.name}</Text>
                        </TouchableOpacity>
                    ))
                )}
            </View>
        </Modal>
    );
}
