import React, { useState } from 'react';
import { View, Text, SafeAreaView, ScrollView, TouchableOpacity } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';

// Step 1: Basic Info (Title, Sport, Type)
// Step 2: Participants (Select Teams/Players)
// Step 3: Logistics (Date, Time, Venue)

export default function EventCreateScreen() {
    const [step, setStep] = useState(1);
    const [isSubmitting, setIsSubmitting] = useState(false);

    const handleNext = () => setStep(s => s + 1);
    const handleBack = () => setStep(s => s - 1);

    const handleCreate = () => {
        setIsSubmitting(true);
        setTimeout(() => {
            setIsSubmitting(false);
            router.replace('/(tabs)/my-events');
        }, 1000);
    };

    return (
        <SafeAreaView className="flex-1 bg-background-dark">
            <View className="flex-row items-center px-4 py-3 border-b border-border-dark">
                <TouchableOpacity onPress={() => step === 1 ? router.back() : handleBack()} className="p-2 -ml-2">
                    <MaterialCommunityIcons name="arrow-left" size={24} color="#ffffff" />
                </TouchableOpacity>
                <Text className="text-text-primary font-bold text-lg flex-1 text-center pr-8">Create Event</Text>
            </View>

            <View className="px-6 py-4 flex-row justify-center items-center">
                <View className={`w-8 h-8 rounded-full items-center justify-center ${step >= 1 ? 'bg-primary-light' : 'bg-surface-dark border border-border-dark'}`}>
                    <Text className={step >= 1 ? 'text-white font-bold' : 'text-text-secondary'}>1</Text>
                </View>
                <View className={`w-12 h-1 ${step >= 2 ? 'bg-primary-light' : 'bg-surface-dark'}`} />
                <View className={`w-8 h-8 rounded-full items-center justify-center ${step >= 2 ? 'bg-primary-light' : 'bg-surface-dark border border-border-dark'}`}>
                    <Text className={step >= 2 ? 'text-white font-bold' : 'text-text-secondary'}>2</Text>
                </View>
                <View className={`w-12 h-1 ${step >= 3 ? 'bg-primary-light' : 'bg-surface-dark'}`} />
                <View className={`w-8 h-8 rounded-full items-center justify-center ${step >= 3 ? 'bg-primary-light' : 'bg-surface-dark border border-border-dark'}`}>
                    <Text className={step >= 3 ? 'text-white font-bold' : 'text-text-secondary'}>3</Text>
                </View>
            </View>

            <ScrollView className="flex-1 px-6">
                {step === 1 && (
                    <View className="py-4">
                        <Text className="text-text-primary text-xl font-bold mb-6">Basic Information</Text>
                        <Input label="Event Title" placeholder="e.g. Summer League Final" />
                        <Text className="text-text-secondary text-sm font-medium mb-1.5">Sport</Text>
                        <TouchableOpacity className="flex-row items-center justify-between border border-border-dark bg-surface-dark rounded-md p-3 mb-4">
                            <Text className="text-text-primary text-[15px]">Football</Text>
                            <MaterialCommunityIcons name="chevron-down" size={20} color="#94A3B8" />
                        </TouchableOpacity>

                        <Text className="text-text-secondary text-sm font-medium mb-1.5">Event Type</Text>
                        <View className="flex-row gap-3">
                            <TouchableOpacity className="flex-1 py-2 items-center border border-primary-light bg-primary-light/10 rounded-md">
                                <Text className="text-primary-light font-medium">Match</Text>
                            </TouchableOpacity>
                            <TouchableOpacity className="flex-1 py-2 items-center border border-border-dark bg-surface-dark rounded-md">
                                <Text className="text-text-secondary font-medium">Tournament</Text>
                            </TouchableOpacity>
                        </View>
                    </View>
                )}

                {step === 2 && (
                    <View className="py-4">
                        <Text className="text-text-primary text-xl font-bold mb-6">Participants</Text>
                        <Input label="Home Team" placeholder="Search teams..." leftIcon={<MaterialCommunityIcons name="magnify" size={20} color="#64748B" />} />

                        <View className="flex-row items-center justify-center py-2">
                            <Text className="text-text-secondary font-bold uppercase">VS</Text>
                        </View>

                        <Input label="Away Team" placeholder="Search teams..." leftIcon={<MaterialCommunityIcons name="magnify" size={20} color="#64748B" />} />
                    </View>
                )}

                {step === 3 && (
                    <View className="py-4">
                        <Text className="text-text-primary text-xl font-bold mb-6">Logistics</Text>
                        <Input label="Date" placeholder="YYYY-MM-DD" leftIcon={<MaterialCommunityIcons name="calendar" size={20} color="#64748B" />} />
                        <Input label="Time" placeholder="HH:MM" leftIcon={<MaterialCommunityIcons name="clock-outline" size={20} color="#64748B" />} />
                        <Input label="Venue" placeholder="e.g. Wembley Stadium" leftIcon={<MaterialCommunityIcons name="map-marker-outline" size={20} color="#64748B" />} />
                    </View>
                )}
            </ScrollView>

            <View className="p-4 border-t border-border-dark bg-background-dark flex-row justify-between">
                {step > 1 ? (
                    <Button variant="outline" onPress={handleBack} className="flex-1 mr-2">Back</Button>
                ) : <View className="flex-1 mr-2" />}

                {step < 3 ? (
                    <Button variant="primary" onPress={handleNext} className="flex-1 ml-2">Next</Button>
                ) : (
                    <Button variant="primary" onPress={handleCreate} isLoading={isSubmitting} className="flex-1 ml-2">Create Event</Button>
                )}
            </View>
        </SafeAreaView>
    );
}
