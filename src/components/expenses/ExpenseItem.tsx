import { categories } from '@/constants/categories';
import { Expense } from '@/types/expense';
import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

type Props = {
    expense: Expense;
    onPress?: () => void;
    onDelete?: (id: string) => void;
};

export function ExpenseItem({ expense, onPress, onDelete }: Props) {
    const categoryInfo = categories[expense.category] || categories.other;

    return (
        <TouchableOpacity
            style={styles.container}
            activeOpacity={0.7}
            onPress={onPress}
        >
            <View
                style={[
                    styles.iconContainer,
                    { backgroundColor: `${categoryInfo.color}15` },
                ]}
            >
                <Ionicons
                    name={categoryInfo.icon as keyof typeof Ionicons.glyphMap}
                    size={22}
                    color={categoryInfo.color}
                />
            </View>

            <View style={styles.info}>
                <View style={styles.merchantRow}>
                    <Text style={styles.merchant}>{expense.merchant}</Text>
                    {expense.aiCategorized && (
                        <View style={styles.aiBadge}>
                            <Ionicons name="sparkles" size={10} color="#8B5CF6" />
                            <Text style={styles.aiBadgeText}>AI</Text>
                        </View>
                    )}
                </View>

                <Text style={styles.category}>
                    {categoryInfo.label} • {expense.date}
                </Text>

                {expense.description ? (
                    <Text style={styles.description} numberOfLines={1}>
                        {expense.description}
                    </Text>
                ) : null}
            </View>

            <View style={styles.rightContainer}>
                <View style={styles.amountContainer}>
                    <Text style={styles.amount}>
                        -${expense.amount.toFixed(2)}
                    </Text>

                    <Text style={styles.currency}>
                        {expense.currency || 'MXN'}
                    </Text>
                </View>

                {onDelete && (
                    <TouchableOpacity
                        style={styles.deleteButton}
                        onPress={() => onDelete(expense.id)}
                        hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
                    >
                        <Ionicons name="trash-outline" size={16} color="#94A3B8" />
                    </TouchableOpacity>
                )}
            </View>
        </TouchableOpacity>
    );
}

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: 14,
        borderBottomWidth: 1,
        borderBottomColor: '#F1F5F9',
    },

    iconContainer: {
        width: 46,
        height: 46,
        borderRadius: 14,
        alignItems: 'center',
        justifyContent: 'center',
        marginRight: 12,
    },

    info: {
        flex: 1,
    },

    merchantRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 6,
    },

    merchant: {
        fontSize: 16,
        fontWeight: '600',
        color: '#0F172A',
    },

    aiBadge: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 2,
        backgroundColor: '#F3E8FF',
        paddingHorizontal: 6,
        paddingVertical: 2,
        borderRadius: 8,
    },

    aiBadgeText: {
        fontSize: 9,
        fontWeight: '700',
        color: '#7C3AED',
    },

    category: {
        fontSize: 13,
        color: '#64748B',
        marginTop: 2,
    },

    description: {
        fontSize: 12,
        color: '#94A3B8',
        marginTop: 2,
    },

    rightContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12,
    },

    amountContainer: {
        alignItems: 'flex-end',
    },

    amount: {
        fontSize: 15,
        fontWeight: '600',
        color: '#0F172A',
    },

    currency: {
        fontSize: 11,
        color: '#94A3B8',
        marginTop: 2,
    },

    deleteButton: {
        padding: 4,
    },
});