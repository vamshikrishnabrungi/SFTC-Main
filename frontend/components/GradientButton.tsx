import React from 'react';
import { TouchableOpacity, Text, StyleSheet, ActivityIndicator, ViewStyle, TextStyle } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Colors, Layout } from '../constants/Colors';

interface GradientButtonProps {
    title: string;
    onPress: () => void;
    variant?: 'primary' | 'secondary' | 'outline';
    isLoading?: boolean;
    style?: ViewStyle;
    textStyle?: TextStyle;
    icon?: React.ReactNode;
}

export const GradientButton: React.FC<GradientButtonProps> = ({
    title,
    onPress,
    variant = 'primary',
    isLoading = false,
    style,
    textStyle,
    icon,
}) => {
    if (variant === 'outline') {
        return (
            <TouchableOpacity
                style={[styles.outlineButton, style]}
                onPress={onPress}
                disabled={isLoading}
                activeOpacity={0.8}
            >
                {isLoading ? (
                    <ActivityIndicator color={Colors.dark.text} />
                ) : (
                    <>
                        {icon}
                        <Text style={[styles.outlineText, textStyle]}>{title}</Text>
                    </>
                )}
            </TouchableOpacity>
        );
    }

    return (
        <TouchableOpacity
            onPress={onPress}
            disabled={isLoading}
            activeOpacity={0.8}
            style={[styles.container, style]}
        >
            <LinearGradient
                colors={
                    variant === 'primary'
                        ? [Colors.dark.accent, '#8BC34A'] // Volt to Green
                        : [Colors.dark.surfaceHighlight, Colors.dark.surface]
                }
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                style={styles.gradient}
            >
                {isLoading ? (
                    <ActivityIndicator color={variant === 'primary' ? '#000' : '#fff'} />
                ) : (
                    <>
                        {icon}
                        <Text
                            style={[
                                styles.text,
                                variant === 'primary' ? styles.primaryText : styles.secondaryText,
                                textStyle,
                            ]}
                        >
                            {title}
                        </Text>
                    </>
                )}
            </LinearGradient>
        </TouchableOpacity>
    );
};

const styles = StyleSheet.create({
    container: {
        borderRadius: Layout.borderRadius.full,
        overflow: 'hidden',
    },
    gradient: {
        paddingVertical: 16,
        paddingHorizontal: 32,
        alignItems: 'center',
        justifyContent: 'center',
        flexDirection: 'row',
        gap: 8,
    },
    outlineButton: {
        paddingVertical: 16,
        paddingHorizontal: 32,
        borderRadius: Layout.borderRadius.full,
        borderWidth: 1,
        borderColor: Colors.dark.border,
        alignItems: 'center',
        justifyContent: 'center',
        flexDirection: 'row',
        gap: 8,
    },
    text: {
        fontSize: 16,
        fontWeight: '600',
        letterSpacing: 0.5,
    },
    primaryText: {
        color: Colors.dark.accentText,
    },
    secondaryText: {
        color: Colors.dark.text,
    },
    outlineText: {
        color: Colors.dark.text,
        fontSize: 16,
        fontWeight: '600',
        letterSpacing: 0.5,
    },
});
