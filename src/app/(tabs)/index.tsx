import { SavingsOpportunityCard } from '@/components/dashboard/SavingsOpportunityCard';
import { SpendingCard } from '@/components/dashboard/SpendingCard';
import { AiQuickAddModal } from '@/components/expenses/AiQuickAddModal';
import { ExpenseItem } from '@/components/expenses/ExpenseItem';
import { categories } from '@/constants/categories';
import { useExpenseStore } from '@/stores/useExpenseStore';
import { ExpenseCategory } from '@/types/expense';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import React, { useState } from 'react';
import {
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { useAuthStore } from '@/stores/useAuthStore';

export default function HomeScreen() {
    const user = useAuthStore((s) => s.user);
    const logout = useAuthStore((s) => s.logout);
    const expenses = useExpenseStore((s) => s.expenses);
    const insights = useExpenseStore((s) => s.insights);
    const deleteExpense = useExpenseStore((s) => s.deleteExpense);
    const selectedCategory = useExpenseStore((s) => s.selectedCategory);
    const setCategoryFilter = useExpenseStore((s) => s.setCategoryFilter);

    const [isAddModalOpen, setIsAddModalOpen] = useState(false);

    const handleLogout = () => {
        logout();
        router.replace('/login');
    };

    // Filter expenses by selected category
    const filteredExpenses = selectedCategory === 'all'
        ? expenses
        : expenses.filter((e) => e.category === selectedCategory);

    const firstName = user?.name ? user.name.split(' ')[0] : 'Alex';

    return (
        <SafeAreaView style={styles.safeArea}>
            <ScrollView
                contentContainerStyle={styles.container}
                showsVerticalScrollIndicator={false}
            >
                {/* Header */}
                <View style={styles.header}>
                    <View>
                        <View style={styles.greetingRow}>
                            <Text style={styles.greeting}>
                                Hello, {firstName} 👋
                            </Text>
                            <View style={styles.proBadge}>
                                <Text style={styles.proBadgeText}>AI PRO</Text>
                            </View>
                        </View>

                        <Text style={styles.subtitle}>
                            AI Expense Optimizer & Savings Hub
                        </Text>
                    </View>

                    <View style={styles.headerActions}>
                        <TouchableOpacity style={styles.notification} activeOpacity={0.7}>
                            <Ionicons
                                name="notifications-outline"
                                size={22}
                                color="#0F172A"
                            />
                            <View style={styles.notificationDot} />
                        </TouchableOpacity>

                        <TouchableOpacity style={styles.logoutBtn} onPress={handleLogout} activeOpacity={0.7}>
                            <Ionicons
                                name="log-out-outline"
                                size={20}
                                color="#EF4444"
                            />
                        </TouchableOpacity>
                    </View>
                </View>

                {/* Spending Overview Card */}
                <SpendingCard />

                {/* AI Insights / Savings Opportunities Section */}
                <View style={styles.sectionHeader}>
                    <View style={styles.sectionTitleRow}>
                        <Ionicons name="sparkles" size={20} color="#8B5CF6" />
                        <Text style={styles.sectionTitle}>
                            AI Savings Opportunities
                        </Text>
                    </View>

                    <TouchableOpacity onPress={() => router.push('/(tabs)/savings')}>
                        <Text style={styles.seeAll}>
                            View all ({insights.filter(i => !i.applied).length})
                        </Text>
                    </TouchableOpacity>
                </View>

                {insights.length > 0 ? (
                    insights.slice(0, 2).map((insight) => (
                        <SavingsOpportunityCard key={insight.id} insight={insight} />
                    ))
                ) : (
                    <View style={styles.emptyInsights}>
                        <Text style={styles.emptyInsightsText}>✨ You've applied all current AI savings tips!</Text>
                    </View>
                )}

                {/* Recent Expenses Section */}
                <View style={styles.sectionHeader}>
                    <Text style={styles.sectionTitle}>
                        Recent Transactions
                    </Text>

                    <TouchableOpacity onPress={() => router.push('/(tabs)/expenses')}>
                        <Text style={styles.seeAll}>
                            See all
                        </Text>
                    </TouchableOpacity>
                </View>

                {/* Category Filter Chips */}
                <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.filterScroll}>
                    <TouchableOpacity
                        style={[styles.filterChip, selectedCategory === 'all' && styles.filterChipActive]}
                        onPress={() => setCategoryFilter('all')}
                    >
                        <Text style={[styles.filterChipText, selectedCategory === 'all' && styles.filterChipTextActive]}>
                            All ({expenses.length})
                        </Text>
                    </TouchableOpacity>

                    {(Object.keys(categories) as ExpenseCategory[]).map((catKey) => {
                        const cat = categories[catKey];
                        const isActive = selectedCategory === catKey;
                        const count = expenses.filter(e => e.category === catKey).length;
                        return (
                            <TouchableOpacity
                                key={catKey}
                                style={[styles.filterChip, isActive && { backgroundColor: `${cat.color}20`, borderColor: cat.color }]}
                                onPress={() => setCategoryFilter(catKey)}
                            >
                                <Text style={[styles.filterChipText, isActive && { color: cat.color, fontWeight: '700' }]}>
                                    {cat.label} ({count})
                                </Text>
                            </TouchableOpacity>
                        );
                    })}
                </ScrollView>

                {/* Expenses List */}
                <View style={styles.expensesCard}>
                    {filteredExpenses.length > 0 ? (
                        filteredExpenses.slice(0, 5).map((expense) => (
                            <ExpenseItem
                                key={expense.id}
                                expense={expense}
                                onDelete={deleteExpense}
                            />
                        ))
                    ) : (
                        <View style={styles.emptyExpenses}>
                            <Text style={styles.emptyText}>No expenses found in this category.</Text>
                        </View>
                    )}
                </View>
            </ScrollView>

            {/* Floating Action Button (FAB) */}
            <TouchableOpacity
                style={styles.fab}
                activeOpacity={0.85}
                onPress={() => setIsAddModalOpen(true)}
            >
                <Ionicons
                    name="sparkles"
                    size={22}
                    color="#FFFFFF"
                />
                <Text style={styles.fabText}>Add Expense</Text>
            </TouchableOpacity>

            {/* AI Quick Add Modal */}
            <AiQuickAddModal
                visible={isAddModalOpen}
                onClose={() => setIsAddModalOpen(false)}
            />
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
        paddingBottom: 120,
    },

    header: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginBottom: 20,
    },

    greetingRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
    },

    greeting: {
        fontSize: 24,
        fontWeight: '700',
        color: '#0F172A',
    },

    proBadge: {
        backgroundColor: '#F3E8FF',
        borderColor: '#C084FC',
        borderWidth: 1,
        paddingHorizontal: 8,
        paddingVertical: 2,
        borderRadius: 10,
    },

    proBadgeText: {
        fontSize: 10,
        fontWeight: '800',
        color: '#7C3AED',
    },

    subtitle: {
        color: '#64748B',
        fontSize: 13,
        marginTop: 4,
    },

    headerActions: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 10,
    },

    notification: {
        width: 44,
        height: 44,
        borderRadius: 14,
        backgroundColor: '#FFFFFF',
        alignItems: 'center',
        justifyContent: 'center',
        shadowColor: '#0F172A',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 6,
        elevation: 2,
    },

    logoutBtn: {
        width: 44,
        height: 44,
        borderRadius: 14,
        backgroundColor: '#FEF2F2',
        borderWidth: 1,
        borderColor: '#FCA5A5',
        alignItems: 'center',
        justifyContent: 'center',
    },

    notificationDot: {
        position: 'absolute',
        top: 10,
        right: 12,
        width: 8,
        height: 8,
        borderRadius: 4,
        backgroundColor: '#EF4444',
    },

    sectionHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginTop: 26,
        marginBottom: 12,
    },

    sectionTitleRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 6,
    },

    sectionTitle: {
        fontSize: 18,
        fontWeight: '700',
        color: '#0F172A',
    },

    seeAll: {
        color: '#6366F1',
        fontWeight: '600',
        fontSize: 13,
    },

    emptyInsights: {
        backgroundColor: '#F1F5F9',
        padding: 16,
        borderRadius: 16,
        alignItems: 'center',
    },

    emptyInsightsText: {
        color: '#475569',
        fontSize: 13,
        fontWeight: '500',
    },

    filterScroll: {
        marginBottom: 12,
    },

    filterChip: {
        backgroundColor: '#FFFFFF',
        borderWidth: 1,
        borderColor: '#E2E8F0',
        borderRadius: 20,
        paddingHorizontal: 14,
        paddingVertical: 8,
        marginRight: 8,
    },

    filterChipActive: {
        backgroundColor: '#6366F1',
        borderColor: '#6366F1',
    },

    filterChipText: {
        fontSize: 13,
        color: '#64748B',
        fontWeight: '500',
    },

    filterChipTextActive: {
        color: '#FFFFFF',
        fontWeight: '700',
    },

    expensesCard: {
        backgroundColor: '#FFFFFF',
        borderRadius: 24,
        paddingHorizontal: 18,
        shadowColor: '#0F172A',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.04,
        shadowRadius: 12,
        elevation: 3,
    },

    emptyExpenses: {
        paddingVertical: 30,
        alignItems: 'center',
    },

    emptyText: {
        color: '#94A3B8',
        fontSize: 14,
    },

    fab: {
        position: 'absolute',
        right: 20,
        bottom: 85,
        height: 54,
        paddingHorizontal: 20,
        borderRadius: 27,
        backgroundColor: '#6366F1',
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 8,
        elevation: 8,
        shadowColor: '#6366F1',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.35,
        shadowRadius: 10,
    },

    fabText: {
        color: '#FFFFFF',
        fontWeight: '700',
        fontSize: 15,
    },
});