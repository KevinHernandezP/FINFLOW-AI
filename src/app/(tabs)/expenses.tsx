import { AiQuickAddModal } from '@/components/expenses/AiQuickAddModal';
import { ExpenseItem } from '@/components/expenses/ExpenseItem';
import { categories } from '@/constants/categories';
import { useExpenseStore } from '@/stores/useExpenseStore';
import { ExpenseCategory } from '@/types/expense';
import { Ionicons } from '@expo/vector-icons';
import React, { useState } from 'react';
import {
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function ExpensesScreen() {
    const expenses = useExpenseStore((s) => s.expenses);
    const deleteExpense = useExpenseStore((s) => s.deleteExpense);
    const [searchQuery, setSearchQuery] = useState('');
    const [selectedCat, setSelectedCat] = useState<ExpenseCategory | 'all'>('all');
    const [isAddOpen, setIsAddOpen] = useState(false);

    const filtered = expenses.filter((e) => {
        const matchesCat = selectedCat === 'all' || e.category === selectedCat;
        const matchesQuery = !searchQuery ||
            e.merchant.toLowerCase().includes(searchQuery.toLowerCase()) ||
            (e.description && e.description.toLowerCase().includes(searchQuery.toLowerCase()));
        return matchesCat && matchesQuery;
    });

    const totalFiltered = filtered.reduce((sum, item) => sum + item.amount, 0);

    return (
        <SafeAreaView style={styles.safeArea}>
            <View style={styles.header}>
                <View>
                    <Text style={styles.title}>Expense History</Text>
                    <Text style={styles.subtitle}>
                        {filtered.length} transactions (${totalFiltered.toFixed(2)} MXN)
                    </Text>
                </View>

                <TouchableOpacity
                    style={styles.addBtn}
                    onPress={() => setIsAddOpen(true)}
                >
                    <Ionicons name="add" size={24} color="#FFFFFF" />
                </TouchableOpacity>
            </View>

            {/* Search Input */}
            <View style={styles.searchContainer}>
                <Ionicons name="search" size={18} color="#94A3B8" />
                <TextInput
                    style={styles.searchInput}
                    placeholder="Search merchant, notes..."
                    placeholderTextColor="#94A3B8"
                    value={searchQuery}
                    onChangeText={setSearchQuery}
                />
                {searchQuery ? (
                    <TouchableOpacity onPress={() => setSearchQuery('')}>
                        <Ionicons name="close-circle" size={18} color="#94A3B8" />
                    </TouchableOpacity>
                ) : null}
            </View>

            {/* Category Filter Chips */}
            <View style={styles.filterWrapper}>
                <ScrollView horizontal showsHorizontalScrollIndicator={false}>
                    <TouchableOpacity
                        style={[styles.chip, selectedCat === 'all' && styles.chipActive]}
                        onPress={() => setSelectedCat('all')}
                    >
                        <Text style={[styles.chipText, selectedCat === 'all' && styles.chipTextActive]}>
                            All ({expenses.length})
                        </Text>
                    </TouchableOpacity>

                    {(Object.keys(categories) as ExpenseCategory[]).map((catKey) => {
                        const info = categories[catKey];
                        const isActive = selectedCat === catKey;
                        const count = expenses.filter((e) => e.category === catKey).length;
                        return (
                            <TouchableOpacity
                                key={catKey}
                                style={[
                                    styles.chip,
                                    isActive && { backgroundColor: `${info.color}20`, borderColor: info.color },
                                ]}
                                onPress={() => setSelectedCat(catKey)}
                            >
                                <Text style={[styles.chipText, isActive && { color: info.color, fontWeight: '700' }]}>
                                    {info.label} ({count})
                                </Text>
                            </TouchableOpacity>
                        );
                    })}
                </ScrollView>
            </View>

            {/* Expense List */}
            <ScrollView
                contentContainerStyle={styles.listContainer}
                showsVerticalScrollIndicator={false}
            >
                <View style={styles.card}>
                    {filtered.length > 0 ? (
                        filtered.map((item) => (
                            <ExpenseItem
                                key={item.id}
                                expense={item}
                                onDelete={deleteExpense}
                            />
                        ))
                    ) : (
                        <View style={styles.emptyContainer}>
                            <Ionicons name="receipt-outline" size={48} color="#CBD5E1" />
                            <Text style={styles.emptyTitle}>No matching expenses</Text>
                            <Text style={styles.emptySub}>
                                Try searching for another keyword or category filter.
                            </Text>
                        </View>
                    )}
                </View>
            </ScrollView>

            <AiQuickAddModal
                visible={isAddOpen}
                onClose={() => setIsAddOpen(false)}
            />
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    safeArea: {
        flex: 1,
        backgroundColor: '#F8FAFC',
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: 20,
        paddingTop: 16,
        paddingBottom: 12,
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
    addBtn: {
        width: 44,
        height: 44,
        borderRadius: 14,
        backgroundColor: '#6366F1',
        alignItems: 'center',
        justifyContent: 'center',
    },
    searchContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#FFFFFF',
        marginHorizontal: 20,
        borderRadius: 16,
        paddingHorizontal: 14,
        height: 46,
        borderWidth: 1,
        borderColor: '#E2E8F0',
        marginBottom: 12,
        gap: 8,
    },
    searchInput: {
        flex: 1,
        fontSize: 14,
        color: '#0F172A',
    },
    filterWrapper: {
        paddingLeft: 20,
        marginBottom: 14,
    },
    chip: {
        backgroundColor: '#FFFFFF',
        borderWidth: 1,
        borderColor: '#E2E8F0',
        borderRadius: 18,
        paddingHorizontal: 14,
        paddingVertical: 7,
        marginRight: 8,
    },
    chipActive: {
        backgroundColor: '#6366F1',
        borderColor: '#6366F1',
    },
    chipText: {
        fontSize: 13,
        color: '#64748B',
    },
    chipTextActive: {
        color: '#FFFFFF',
        fontWeight: '700',
    },
    listContainer: {
        paddingHorizontal: 20,
        paddingBottom: 100,
    },
    card: {
        backgroundColor: '#FFFFFF',
        borderRadius: 24,
        paddingHorizontal: 18,
        elevation: 2,
        shadowColor: '#0F172A',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.04,
        shadowRadius: 8,
    },
    emptyContainer: {
        paddingVertical: 40,
        alignItems: 'center',
    },
    emptyTitle: {
        fontSize: 16,
        fontWeight: '700',
        color: '#475569',
        marginTop: 12,
    },
    emptySub: {
        fontSize: 13,
        color: '#94A3B8',
        marginTop: 4,
        textAlign: 'center',
    },
});
