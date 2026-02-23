import React, { Component, ErrorInfo } from 'react';
import { View, Text } from 'react-native';
import { Button } from './Button';
import { MaterialCommunityIcons } from '@expo/vector-icons';

interface Props {
    children: React.ReactNode;
}

interface State {
    hasError: boolean;
    error: Error | null;
}

export class ErrorBoundary extends Component<Props, State> {
    constructor(props: Props) {
        super(props);
        this.state = { hasError: false, error: null };
    }

    static getDerivedStateFromError(error: Error): State {
        return { hasError: true, error };
    }

    componentDidCatch(error: Error, errorInfo: ErrorInfo) {
        console.error('ErrorBoundary caught an error: ', error, errorInfo);
        // Add Sentry or other error reporting here in the future
    }

    resetError = () => {
        this.setState({ hasError: false, error: null });
    };

    render() {
        if (this.state.hasError) {
            return (
                <View className="flex-1 bg-background-dark items-center justify-center px-6">
                    <MaterialCommunityIcons name="alert-circle-outline" size={64} color="#EF4444" className="mb-4" />
                    <Text className="text-text-primary h2 text-center mb-2">Something went wrong</Text>
                    <Text className="text-text-secondary body text-center mb-8">
                        {this.state.error?.message || 'An unexpected error occurred.'}
                    </Text>
                    <Button onPress={this.resetError} className="w-full">
                        Try again
                    </Button>
                </View>
            );
        }

        return this.props.children;
    }
}
