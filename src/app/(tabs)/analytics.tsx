import { categories } from '@/constants/categories';
import { useExpenseStore } from '@/stores/useExpenseStore';
import { ExpenseCategory } from '@/types/expense';
import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import {
    ScrollView,
    StyleSheet,
    Text,
    View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function AnalyticsScreen() {
    const expenses = useExpenseStore((s) => s.expenses);
    const getCategoryTotals = useExpenseStore((s) => s.getCategoryTotals);
    const getTotalSpent = useExpenseStore((s) => s.getTotalSpent);

    const totalSpent = getTotalSpent() || 1;
    const categoryTotals = getCategoryTotals();

    // Sort categories by highest spent
    const sortedCategories = (Object.keys(categoryTotals) as ExpenseCategory[])
        .map((cat) => ({
            cat,
            amount: categoryTotals[cat],
            percent: Math.round((categoryTotals[cat] / totalSpent) * 100),
            info: categories[cat] || categories.other,
        }))
        .filter((item) => item.amount > 0)
        .sort((a, b) => b.amount - a.amount);

    return (
        <SafeAreaView style={styles.safeArea}>
            <ScrollView
                contentContainerStyle={styles.container}
                showsVerticalScrollIndicator={false}
            >
                {/* Header */}
                <View style={styles.header}>
                    <Text style={styles.title}>Spending Analytics</Text>
                    <Text style={styles.subtitle}>AI visual breakdown & category trends</Text>
                </View>

                {/* Financial Health Score Card */}
                <View style={styles.healthCard}>
                    <View style={styles.healthHeader}>
                        <View style={styles.scoreBadge}>
                            <Ionicons name="shield-checkmark" size={24} color="#10B981" />
                            <Text style={styles.scoreText}>94/100</Text>
                        </View>

                        <View style={styles.healthTitleContainer}>
                            <Text style={styles.healthTitle}>AI Financial Health</Text>
                            <Text style={styles.healthSubtitle}>Excellent spending habits</Text>
                        </View>
                    </View>

                    <Text style={styles.healthDesc}>
                        Your essential expense ratio is balanced. AI predicts you can save an extra $960 MXN by optimizing food delivery purchases.
                    </Text>
                </View>

                {/* Category Breakdown Section */}
                <Text style={styles.sectionTitle}>Category Spending Breakdown</Text>
                <View style={styles.breakdownCard}>
                    {sortedCategories.length > 0 ? (
                        sortedCategories.map((item) => (
                            <View key={item.cat} style={styles.catRow}>
                                <View style={styles.catMeta}>
                                    <View
                                        style={[
                                            styles.catIconWrapper,
                                            { backgroundColor: `${item.info.color}15` },
                                        ]}
                                    >
                                        <Ionicons
                                            name={item.info.icon as keyof typeof Ionicons.glyphMap}
                                            size={20}
                                            color={item.info.color}
                                        />
                                    </View>

                                    <View style={styles.catDetails}>
                                        <Text style={styles.catName}>{item.info.label}</Text>
                                        <Text style={styles.catSub}>
                                            ${item.amount.toLocaleString()} MXN ({item.percent}%)
                                        </Text>
                                    </View>

                                    <Text style={styles.catPercentText}>{item.percent}%</Text>
                                </View>

                                {/* Progress Bar */}
                                <View style={styles.track}>
                                    <View
                                        style={[
                                            styles.fill,
                                            {
                                                width: `${item.percent}%`,
                                                backgroundColor: item.info.color,
                                            },
                                        ]}
                                    />
                                </View>
                            </View>
                        ))
                    ) : (
                        <Text style={styles.noData}>No transaction data available yet.</Text>
                    )}
                </View>

                {/* Monthly Spending Trend Comparison */}
                <Text style={[styles.sectionTitle, { marginTop: 24 }]}>Monthly Benchmark</Text>
                <View style={styles.benchmarkCard}>
                    <View style={styles.benchmarkItem}>
                        <Text style={styles.benchmarkLabel}>This Month</Text>
                        <Text style={styles.benchmarkVal}>${totalSpent.toLocaleString()} MXN</Text>
                        <Text style={styles.benchmarkSub}>Current spending velocity</Text>
                    </View>

                    <View style={styles.divider} />

                    <View style={styles.benchmarkItem}>
                        <Text style={styles.benchmarkLabel}>Last Month</Text>
                        <Text style={styles.benchmarkVal}>$4,680 MXN</Text>
                        <Text style={styles.benchmarkSubTrend}>↓ 8.4% less spent</Text>
                    </View>
                </View>
            </ScrollView>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    safeArea: {
        flex: 1,
        backgroundColor: '#F8FAFC',
    },
    container: {
        padding: 20,
        paddingBottom: 110,
    },
    header: {
        marginBottom: 20,
    },
    title: {
        fontSize: 24,
        fontWeight: '700',
        color: '#0F172A',
    },
    subtitle: {
        fontSize: 13,
        color: '#64748B',
        marginTop: 2,
    },
    healthCard: {
        backgroundColor: '#FFFFFF',
        borderRadius: 24,
        padding: 20,
        marginBottom: 24,
        borderWidth: 1,
        borderColor: '#E2E8F0',
        shadowColor: '#0F172A',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.04,
        shadowRadius: 10,
        elevation: 3,
    },
    healthHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 14,
        marginBottom: 12,
    },
    scoreBadge: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 6,
        backgroundColor: '#ECFDF5',
        paddingHorizontal: 12,
        paddingVertical: 8,
        borderRadius: 14,
    },
    scoreText: {
        fontSize: 16,
        fontWeight: '800',
        color: '#047857',
    },
    healthTitleContainer: {
        flex: 1,
    },
    healthTitle: {
        fontSize: 16,
        fontWeight: '700',
        color: '#0F172A',
    },
    healthSubtitle: {
        fontSize: 12,
        color: '#10B981',
        fontWeight: '600',
    },
    healthDesc: {
        fontSize: 13,
        color: '#64748B',
        lineHeight: 18,
    },
    sectionTitle: {
        fontSize: 18,
        fontWeight: '700',
        color: '#0F172A',
        marginBottom: 12,
    },
    breakdownCard: {
        backgroundColor: '#FFFFFF',
        borderRadius: 24,
        padding: 20,
        shadowColor: '#0F172A',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.04,
        shadowRadius: 8,
        elevation: 2,
    },
    catRow: {
        marginBottom: 18,
    },
    catMeta: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 8,
    },
    catIconWrapper: {
        width: 38,
        height: 38,
        borderRadius: 12,
        alignItems: 'center',
        justifyContent: 'center',
        marginRight: 10,
    },
    catDetails: {
        flex: 1,
    },
    catName: {
        fontSize: 15,
        fontWeight: '600',
        color: '#0F172A',
    },
    catSub: {
        fontSize: 12,
        color: '#64748B',
    },
    catPercentText: {
        fontSize: 14,
        fontWeight: '700',
        color: '#0F172A',
    },
    track: {
        height: 8,
        backgroundColor: '#F1F5F9',
        borderRadius: 4,
        overflow: 'hidden',
    },
    fill: {
        height: '100%',
        borderRadius: 4,
    },
    noData: {
        color: '#94A3B8',
        fontSize: 14,
        textAlign: 'center',
        paddingVertical: 20,
    },
    benchmarkCard: {
        flexDirection: 'row',
        backgroundColor: '#FFFFFF',
        borderRadius: 24,
        padding: 20,
        alignItems: 'center',
        elevation: 2,
        shadowColor: '#0F172A',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.04,
        shadowRadius: 8,
    },
    benchmarkItem: {
        flex: 1,
    },
    benchmarkLabel: {
        fontSize: 12,
        color: '#64748B',
        fontWeight: '500',
    },
    benchmarkVal: {
        fontSize: 18,
        fontWeight: '700',
        color: '#0F172A',
        marginTop: 4,
    },
    benchmarkSub: {
        fontSize: 11,
        color: '#94A3B8',
        marginTop: 2,
    },
    benchmarkSubTrend: {
        fontSize: 11,
        color: '#10B981',
        fontWeight: '600',
        marginTop: 2,
    },
    divider: {
        width: 1,
        height: 40,
        backgroundColor: '#E2E8F0',
        marginHorizontal: 16,
    },
});
