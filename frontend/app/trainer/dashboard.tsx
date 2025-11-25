import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Image } from 'react-native';
import { useRouter } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { Ionicons } from '@expo/vector-icons';
import { Colors, Layout } from '../../constants/Colors';
import { GlassCard } from '../../components/GlassCard';
import { GradientButton } from '../../components/GradientButton';

const CLIENTS = [
    {
        id: 1,
        name: 'Sarah Connor',
        plan: 'Strength & Conditioning',
        status: 'Active',
        lastActive: '2h ago',
        image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=150&q=80',
    },
    {
        id: 2,
        name: 'John Wick',
        plan: 'Tactical Fitness',
        status: 'Pending Review',
        lastActive: '5h ago',
        image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=150&q=80',
    },
    {
        id: 3,
        name: 'Bruce Wayne',
        plan: 'Night Patrol Prep',
        status: 'Active',
        lastActive: '1d ago',
        image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=150&q=80',
    },
];

export default function TrainerDashboard() {
    const router = useRouter();

    return (
        <View style={styles.container}>
            <StatusBar style="light" />

            <View style={styles.header}>
                <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
                    <Ionicons name="arrow-back" size={24} color={Colors.dark.text} />
                </TouchableOpacity>
                <Text style={styles.headerTitle}>TRAINER PORTAL</Text>
                <View style={{ width: 40 }} />
            </View>

            <ScrollView contentContainerStyle={styles.scrollContent}>
                {/* Overview Stats */}
                <View style={styles.statsRow}>
                    <GlassCard style={styles.statCard}>
                        <Text style={styles.statValue}>12</Text>
                        <Text style={styles.statLabel}>Active Clients</Text>
                    </GlassCard>
                    <GlassCard style={styles.statCard}>
                        <Text style={styles.statValue}>5</Text>
                        <Text style={styles.statLabel}>Pending Plans</Text>
                    </GlassCard>
                </View>

                {/* Client List */}
                <View style={styles.section}>
                    <View style={styles.sectionHeader}>
                        <Text style={styles.sectionTitle}>YOUR CLIENTS</Text>
                        <TouchableOpacity>
                            <Text style={styles.seeAllText}>See All</Text>
                        </TouchableOpacity>
                    </View>

                    {CLIENTS.map((client) => (
                        <GlassCard key={client.id} style={styles.clientCard}>
                            <Image source={{ uri: client.image }} style={styles.clientImage} />
                            <View style={styles.clientInfo}>
                                <Text style={styles.clientName}>{client.name}</Text>
                                <Text style={styles.clientPlan}>{client.plan}</Text>
                                <View style={styles.clientMeta}>
                                    <View style={[styles.statusBadge, client.status === 'Active' ? styles.statusActive : styles.statusPending]}>
                                        <Text style={styles.statusText}>{client.status}</Text>
                                    </View>
                                    <Text style={styles.lastActive}>{client.lastActive}</Text>
                                </View>
                            </View>
                            <TouchableOpacity style={styles.actionButton}>
                                <Ionicons name="ellipsis-vertical" size={20} color={Colors.dark.textSecondary} />
                            </TouchableOpacity>
                        </GlassCard>
                    ))}
                </View>

                {/* Quick Actions */}
                <View style={styles.section}>
                    <Text style={styles.sectionTitle}>QUICK ACTIONS</Text>
                    <View style={styles.actionsGrid}>
                        <TouchableOpacity style={styles.actionCard}>
                            <View style={styles.actionIcon}>
                                <Ionicons name="add-circle" size={32} color={Colors.dark.accent} />
                            </View>
                            <Text style={styles.actionText}>Assign Workout</Text>
                        </TouchableOpacity>
                        <TouchableOpacity style={styles.actionCard}>
                            <View style={styles.actionIcon}>
                                <Ionicons name="chatbubble-ellipses" size={32} color={Colors.dark.accent} />
                            </View>
                            <Text style={styles.actionText}>Message Client</Text>
                        </TouchableOpacity>
                    </View>
                </View>
            </ScrollView>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: Colors.dark.background,
    },
    header: {
        paddingHorizontal: Layout.spacing.l,
        paddingTop: 60,
        paddingBottom: Layout.spacing.m,
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    backButton: {
        width: 40,
        height: 40,
        borderRadius: 20,
        backgroundColor: Colors.dark.surface,
        alignItems: 'center',
        justifyContent: 'center',
    },
    headerTitle: {
        fontSize: 20,
        fontWeight: '900',
        color: Colors.dark.text,
        letterSpacing: 1,
    },
    scrollContent: {
        paddingHorizontal: Layout.spacing.l,
        paddingBottom: 40,
    },
    statsRow: {
        flexDirection: 'row',
        gap: Layout.spacing.m,
        marginBottom: Layout.spacing.xl,
    },
    statCard: {
        flex: 1,
        alignItems: 'center',
        padding: Layout.spacing.l,
    },
    statValue: {
        fontSize: 32,
        fontWeight: '900',
        color: Colors.dark.accent,
        marginBottom: 4,
    },
    statLabel: {
        fontSize: 12,
        color: Colors.dark.textSecondary,
        fontWeight: '600',
    },
    section: {
        marginBottom: Layout.spacing.xl,
    },
    sectionHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: Layout.spacing.m,
    },
    sectionTitle: {
        fontSize: 14,
        fontWeight: '700',
        color: Colors.dark.textSecondary,
        letterSpacing: 1,
    },
    seeAllText: {
        fontSize: 14,
        color: Colors.dark.accent,
        fontWeight: '600',
    },
    clientCard: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: Layout.spacing.m,
        marginBottom: Layout.spacing.m,
    },
    clientImage: {
        width: 50,
        height: 50,
        borderRadius: 25,
        backgroundColor: Colors.dark.surfaceHighlight,
    },
    clientInfo: {
        flex: 1,
        marginLeft: Layout.spacing.m,
    },
    clientName: {
        fontSize: 16,
        fontWeight: '700',
        color: Colors.dark.text,
        marginBottom: 2,
    },
    clientPlan: {
        fontSize: 12,
        color: Colors.dark.textSecondary,
        marginBottom: 6,
    },
    clientMeta: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
    },
    statusBadge: {
        paddingHorizontal: 6,
        paddingVertical: 2,
        borderRadius: 4,
    },
    statusActive: {
        backgroundColor: 'rgba(50, 215, 75, 0.2)',
    },
    statusPending: {
        backgroundColor: 'rgba(255, 214, 10, 0.2)',
    },
    statusText: {
        fontSize: 10,
        fontWeight: '700',
        color: Colors.dark.text,
        textTransform: 'uppercase',
    },
    lastActive: {
        fontSize: 10,
        color: Colors.dark.textTertiary,
    },
    actionButton: {
        padding: 8,
    },
    actionsGrid: {
        flexDirection: 'row',
        gap: Layout.spacing.m,
    },
    actionCard: {
        flex: 1,
        backgroundColor: Colors.dark.surface,
        padding: Layout.spacing.l,
        borderRadius: Layout.borderRadius.l,
        alignItems: 'center',
        borderWidth: 1,
        borderColor: Colors.dark.border,
    },
    actionIcon: {
        marginBottom: Layout.spacing.s,
    },
    actionText: {
        fontSize: 14,
        fontWeight: '600',
        color: Colors.dark.text,
    },
});
