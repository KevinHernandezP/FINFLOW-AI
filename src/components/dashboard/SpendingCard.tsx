import { useExpenseStore } from '@/stores/useExpenseStore';
import { Ionicons } from '@expo/vector-icons';
import { StyleSheet, Text, View } from 'react-native';

export function SpendingCard() {
    const expenses = useExpenseStore((s) => s.expenses);
    const monthlyBudget = useExpenseStore((s) => s.monthlyBudget);
    const potentialSavings = useExpenseStore((s) => s.getPotentialSavings());

    const totalSpent = expenses.reduce((sum, item) => sum + item.amount, 0);
    const budgetPercent = Math.min(Math.round((totalSpent / monthlyBudget) * 100), 100);

    return (
        <View style={styles.card}>
            <View style={styles.topRow}>
                <View>
                    <Text style={styles.label}>
                        Total Spent This Month
                    </Text>

                    <Text style={styles.amount}>
                        ${totalSpent.toLocaleString('en-US', { minimumFractionDigits: 2 })} <Text style={styles.currency}>MXN</Text>
                    </Text>
                </View>

                <View style={styles.aiBadge}>
                    <Ionicons name="sparkles" size={14} color="#F59E0B" />
                    <Text style={styles.aiBadgeText}>AI Active</Text>
                </View>
            </View>

            {/* Savings opportunity pill */}
            {potentialSavings > 0 && (
                <View style={styles.savingsPill}>
                    <Ionicons name="trending-down" size={16} color="#10B981" />
                    <Text style={styles.savingsText}>
                        AI found <Text style={styles.savingsHighlight}>${potentialSavings} MXN</Text> in savings opportunities
                    </Text>
                </View>
            )}

            {/* Progress bar */}
            <View style={styles.progressContainer}>
                <View style={styles.progressHeader}>
                    <Text style={styles.progressLabel}>Monthly Budget (${monthlyBudget.toLocaleString()} MXN)</Text>
                    <Text style={styles.progressPercent}>{budgetPercent}%</Text>
                </View>

                <View style={styles.track}>
                    <View style={[styles.fill, { width: `${budgetPercent}%` }]} />
                </View>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    card: {
        backgroundColor: '#0F172A',
        borderRadius: 24,
        padding: 22,
        shadowColor: '#6366F1',
        shadowOffset: { width: 0, height: 8 },
        shadowOpacity: 0.15,
        shadowRadius: 16,
        elevation: 8,
    },

    topRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'flex-start',
    },

    label: {
        color: '#94A3B8',
        fontSize: 13,
        fontWeight: '500',
        marginBottom: 6,
    },

    amount: {
        color: '#FFFFFF',
        fontSize: 32,
        fontWeight: '700',
        letterSpacing: -0.5,
    },

    currency: {
        fontSize: 16,
        color: '#94A3B8',
        fontWeight: '400',
    },

    aiBadge: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 4,
        backgroundColor: 'rgba(245, 158, 11, 0.15)',
        borderColor: 'rgba(245, 158, 11, 0.3)',
        borderWidth: 1,
        paddingHorizontal: 10,
        paddingVertical: 5,
        borderRadius: 20,
    },

    aiBadgeText: {
        color: '#FBBF24',
        fontSize: 11,
        fontWeight: '700',
    },

    savingsPill: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 6,
        backgroundColor: 'rgba(16, 185, 129, 0.15)',
        borderColor: 'rgba(16, 185, 129, 0.25)',
        borderWidth: 1,
        borderRadius: 12,
        paddingHorizontal: 12,
        paddingVertical: 10,
        marginTop: 16,
    },

    savingsText: {
        color: '#A7F3D0',
        fontSize: 13,
        fontWeight: '500',
    },

    savingsHighlight: {
        color: '#34D399',
        fontWeight: '700',
    },

    progressContainer: {
        marginTop: 18,
    },

    progressHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: 6,
    },

    progressLabel: {
        color: '#64748B',
        fontSize: 12,
    },

    progressPercent: {
        color: '#C7D2FE',
        fontSize: 12,
        fontWeight: '600',
    },

    track: {
        height: 6,
        backgroundColor: '#1E293B',
        borderRadius: 3,
        overflow: 'hidden',
    },

    fill: {
        height: '100%',
        backgroundColor: '#6366F1',
        borderRadius: 3,
    },
});