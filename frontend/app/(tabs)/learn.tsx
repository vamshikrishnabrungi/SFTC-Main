import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Image, Linking } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { Ionicons } from '@expo/vector-icons';
import { Colors, Layout } from '../../constants/Colors';
import { GlassCard } from '../../components/GlassCard';
import { useAuthStore } from '../../store/authStore';

const CATEGORIES = ['All', 'Technique', 'Nutrition', 'Recovery', 'Mindset'];

const ARTICLES = [
    {
        id: 1,
        title: 'Mastering the Jump Shot',
        category: 'Technique',
        sport: 'Basketball',
        duration: '5 min read',
        image: 'https://images.unsplash.com/photo-1546519638-68e109498ffc?auto=format&fit=crop&w=800&q=80',
    },
    {
        id: 2,
        title: 'Explosive Power for Boxing',
        category: 'Technique',
        sport: 'Boxing',
        duration: '7 min read',
        image: 'https://images.unsplash.com/photo-1549719386-74dfcbf7dbed?auto=format&fit=crop&w=800&q=80',
    },
    {
        id: 3,
        title: 'Post-Run Recovery Routine',
        category: 'Recovery',
        sport: 'Running',
        duration: '4 min read',
        image: 'https://images.unsplash.com/photo-1596727362302-b8d891c42ab8?auto=format&fit=crop&w=800&q=80',
    },
    {
        id: 4,
        title: 'Fueling for Performance',
        category: 'Nutrition',
        sport: 'General',
        duration: '6 min read',
        image: 'https://images.unsplash.com/photo-1490645935967-10de6ba17061?auto=format&fit=crop&w=800&q=80',
    },
];

export default function Learn() {
    const { user } = useAuthStore();
    const [selectedCategory, setSelectedCategory] = useState('All');

    const filteredArticles = ARTICLES.filter(
        (article) =>
            (selectedCategory === 'All' || article.category === selectedCategory) &&
            (article.sport === 'General' || article.sport === user?.sport || !user?.sport)
    );

    return (
        <View style={styles.container}>
            <StatusBar style="light" />

            <View style={styles.header}>
                <Text style={styles.headerTitle}>LEARN</Text>
                <Text style={styles.headerSubtitle}>Expert insights for your game</Text>
            </View>

            <View style={styles.categoriesContainer}>
                <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.categoriesContent}>
                    {CATEGORIES.map((category) => (
                        <TouchableOpacity
                            key={category}
                            style={[
                                styles.categoryButton,
                                selectedCategory === category && styles.categoryButtonActive,
                            ]}
                            onPress={() => setSelectedCategory(category)}
                        >
                            <Text
                                style={[
                                    styles.categoryText,
                                    selectedCategory === category && styles.categoryTextActive,
                                ]}
                            >
                                {category}
                            </Text>
                        </TouchableOpacity>
                    ))}
                </ScrollView>
            </View>

            <ScrollView contentContainerStyle={styles.scrollContent}>
                {filteredArticles.map((article) => (
                    <TouchableOpacity key={article.id} activeOpacity={0.9}>
                        <GlassCard style={styles.articleCard}>
                            <Image source={{ uri: article.image }} style={styles.articleImage} />
                            <View style={styles.articleContent}>
                                <View style={styles.articleMeta}>
                                    <Text style={styles.categoryLabel}>{article.category}</Text>
                                    <Text style={styles.durationLabel}>{article.duration}</Text>
                                </View>
                                <Text style={styles.articleTitle}>{article.title}</Text>
                                <View style={styles.readMoreRow}>
                                    <Text style={styles.readMoreText}>Read Article</Text>
                                    <Ionicons name="arrow-forward" size={16} color={Colors.dark.accent} />
                                </View>
                            </View>
                        </GlassCard>
                    </TouchableOpacity>
                ))}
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
    },
    headerTitle: {
        fontSize: 32,
        fontWeight: '900',
        color: Colors.dark.text,
        letterSpacing: 1,
    },
    headerSubtitle: {
        fontSize: 16,
        color: Colors.dark.textSecondary,
        marginTop: 4,
    },
    categoriesContainer: {
        marginBottom: Layout.spacing.l,
    },
    categoriesContent: {
        paddingHorizontal: Layout.spacing.l,
        gap: 12,
    },
    categoryButton: {
        paddingHorizontal: 16,
        paddingVertical: 8,
        borderRadius: 20,
        backgroundColor: Colors.dark.surface,
        borderWidth: 1,
        borderColor: Colors.dark.border,
    },
    categoryButtonActive: {
        backgroundColor: Colors.dark.accent,
        borderColor: Colors.dark.accent,
    },
    categoryText: {
        fontSize: 14,
        fontWeight: '600',
        color: Colors.dark.text,
    },
    categoryTextActive: {
        color: '#000',
    },
    scrollContent: {
        paddingHorizontal: Layout.spacing.l,
        paddingBottom: 100,
        gap: Layout.spacing.l,
    },
    articleCard: {
        padding: 0,
        overflow: 'hidden',
    },
    articleImage: {
        width: '100%',
        height: 180,
        backgroundColor: Colors.dark.surfaceHighlight,
    },
    articleContent: {
        padding: Layout.spacing.m,
    },
    articleMeta: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: 8,
    },
    categoryLabel: {
        fontSize: 12,
        fontWeight: '700',
        color: Colors.dark.accent,
        textTransform: 'uppercase',
    },
    durationLabel: {
        fontSize: 12,
        color: Colors.dark.textSecondary,
    },
    articleTitle: {
        fontSize: 20,
        fontWeight: '700',
        color: Colors.dark.text,
        marginBottom: Layout.spacing.m,
        lineHeight: 28,
    },
    readMoreRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
    },
    readMoreText: {
        fontSize: 14,
        fontWeight: '600',
        color: Colors.dark.accent,
    },
});
