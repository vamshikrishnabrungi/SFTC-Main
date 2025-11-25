import React from 'react';
import { View, StyleSheet, ViewStyle } from 'react-native';
import { BlurView } from 'expo-blur';
import { Colors, Layout } from '../constants/Colors';

interface GlassCardProps {
    children: React.ReactNode;
    style?: ViewStyle;
    intensity?: number;
}

export const GlassCard: React.FC<GlassCardProps> = ({
    children,
    style,
    intensity = 20,
}) => {
    return (
        <View style={[styles.container, style]}>
            <BlurView intensity={intensity} tint="dark" style={styles.blur}>
                <View style={styles.content}>{children}</View>
            </BlurView>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        borderRadius: Layout.borderRadius.l,
        overflow: 'hidden',
        backgroundColor: 'rgba(28, 28, 30, 0.6)', // Fallback/Tint
        borderWidth: 1,
        borderColor: 'rgba(255, 255, 255, 0.1)',
    },
    blur: {
        width: '100%',
        height: '100%',
    },
    content: {
        padding: Layout.spacing.m,
    },
});
