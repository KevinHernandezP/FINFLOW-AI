import { SavingsOpportunityCard } from '@/components/dashboard/SavingsOpportunityCard';
import { useExpenseStore } from '@/stores/useExpenseStore';
import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import {
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function SavingsScreen() {
    const insights = useExpenseStore((s) => s.insights);
    const getPotentialSavings = useExpenseStore((s) => s.getPotentialSavings);

    const totalPotentialMonthly = getPotentialSavings();
    const totalPotentialYearly = totalPotentialMonthly * 12;
    const appliedCount = insights.filter((i) => i.applied).length;

    return (
        <SafeAreaView style={styles.safeArea}>
            <ScrollView
                contentContainerStyle={styles.container}
                showsVerticalScrollIndicator={false}
            >
                {/* Header */}
                <View style={styles.header}>
                    <View style={styles.headerTitleRow}>
                        <View style={styles.sparkleIconWrapper}>
                            <Ionicons name="sparkles" size={20} color="#8B5CF6" />
                        </View>
                        <View>
                            <Text style={styles.title}>AI Savings Opportunities</Text>
                            <Text style={styles.subtitle}>Automated expense optimization</Text>
                        </View>
                    </View>
                </View>

                {/* Hero Savings Summary Banner */}
                <View style={styles.heroCard}>
                    <Text style={styles.heroLabel}>Potential Savings Found</Text>
                    <Text style={styles.heroAmount}>
                        ${totalPotentialMonthly.toLocaleString()} <Text style={styles.heroCurrency}>MXN / month</Text>
                    </Text>
                    <Text style={styles.heroYearly}>
                        That's up to <Text style={styles.yearlyHighlight}>${totalPotentialYearly.toLocaleString()} MXN</Text> saved per year!
                    </Text>

                    <View style={styles.appliedRow}>
                        <View style={styles.appliedBadge}>
                            <Ionicons name="checkmark-circle" size={16} color="#10B981" />
                            <Text style={styles.appliedBadgeText}>{appliedCount} Savings Actions Applied</Text>
                        </View>
                    </View>
                </View>

                {/* Savings Insights List */}
                <Text style={styles.sectionTitle}>Active AI Recommendations</Text>
                {insights.length > 0 ? (
                    insights.map((insight) => (
                        <SavingsOpportunityCard key={insight.id} insight={insight} />
                    ))
                ) : (
                    <View style={styles.emptyCard}>
                        <Ionicons name="checkmark-done-circle" size={48} color="#10B981" />
                        <Text style={styles.emptyTitle}>All Savings Recommendations Completed!</Text>
                        <Text style={styles.emptySub}>
                            Your AI optimizer is scanning your daily transactions for new savings opportunities.
                        </Text>
                    </View>
                )}

                {/* Custom AI Rules Section */}
                <Text style={[styles.sectionTitle, { marginTop: 24 }]}>Smart AI Guardrails</Text>
                <View style={styles.rulesCard}>
                    <View style={styles.ruleItem}>
                        <View style={styles.ruleIconBg}>
                            <Ionicons name="notifications" size={18} color="#6366F1" />
                        </View>
                        <View style={styles.ruleContent}>
                            <Text style={styles.ruleTitle}>Subscription Audit Alert</Text>
                            <Text style={styles.ruleDesc}>Notify when recurring charges increase by more than 10%.</Text>
                        </View>
                        <View style={styles.ruleStatus}>
                            <Text style={styles.ruleStatusText}>Active</Text>
                        </View>
                    </View>

                    <View style={[styles.ruleItem, { borderBottomWidth: 0 }]}>
                        <View style={styles.ruleIconBg}>
                            <Ionicons name="alert-circle" size={18} color="#F59E0B" />
                        </View>
                        <View style={styles.ruleContent}>
                            <Text style={styles.ruleTitle}>High Dining Out Warning</Text>
                            <Text style={styles.ruleDesc}>Flag when restaurant spend exceeds 25% of budget.</Text>
                        </View>
                        <View style={styles.ruleStatus}>
                            <Text style={styles.ruleStatusText}>Active</Text>
                        </View>
                    </View>
                </View>

                <TouchableOpacity style={styles.addRuleBtn}>
                    <Ionicons name="add-circle-outline" size={18} color="#6366F1" />
                    <Text style={styles.addRuleBtnText}>Create Custom AI Guardrail</Text>
                </TouchableOpacity>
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
    headerTitleRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12,
    },
    sparkleIconWrapper: {
        width: 44,
        height: 44,
        borderRadius: 14,
        backgroundColor: '#F3E8FF',
        alignItems: 'center',
        justifyContent: 'center',
    },
    title: {
        fontSize: 22,
        fontWeight: '700',
        color: '#0F172A',
    },
    subtitle: {
        fontSize: 13,
        color: '#64748B',
        marginTop: 2,
    },
    heroCard: {
        backgroundColor: '#1E1B4B',
        borderRadius: 24,
        padding: 24,
        marginBottom: 24,
    },
    heroLabel: {
        color: '#A5B4FC',
        fontSize: 13,
        fontWeight: '600',
    },
    heroAmount: {
        color: '#FFFFFF',
        fontSize: 32,
        fontWeight: '800',
        marginTop: 6,
    },
    heroCurrency: {
        fontSize: 16,
        color: '#C7D2FE',
        fontWeight: '400',
    },
    heroYearly: {
        color: '#E0E7FF',
        fontSize: 13,
        marginTop: 8,
    },
    yearlyHighlight: {
        color: '#34D399',
        fontWeight: '700',
    },
    appliedRow: {
        marginTop: 16,
        paddingTop: 14,
        borderTopWidth: 1,
        borderTopColor: 'rgba(255,255,255,0.1)',
    },
    appliedBadge: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 6,
    },
    appliedBadgeText: {
        color: '#A7F3D0',
        fontSize: 12,
        fontWeight: '600',
    },
    sectionTitle: {
        fontSize: 18,
        fontWeight: '700',
        color: '#0F172A',
        marginBottom: 12,
    },
    emptyCard: {
        backgroundColor: '#FFFFFF',
        borderRadius: 20,
        padding: 30,
        alignItems: 'center',
    },
    emptyTitle: {
        fontSize: 16,
        fontWeight: '700',
        color: '#0F172A',
        marginTop: 12,
    },
    emptySub: {
        fontSize: 13,
        color: '#64748B',
        textAlign: 'center',
        marginTop: 6,
        lineHeight: 18,
    },
    rulesCard: {
        backgroundColor: '#FFFFFF',
        borderRadius: 20,
        paddingHorizontal: 16,
        paddingVertical: 8,
        elevation: 2,
        shadowColor: '#0F172A',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.04,
        shadowRadius: 8,
    },
    ruleItem: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12,
        paddingVertical: 14,
        borderBottomWidth: 1,
        borderBottomColor: '#F1F5F9',
    },
    ruleIconBg: {
        width: 38,
        height: 38,
        borderRadius: 12,
        backgroundColor: '#EEF2FF',
        alignItems: 'center',
        justifyContent: 'center',
    },
    ruleContent: {
        flex: 1,
    },
    ruleTitle: {
        fontSize: 14,
        fontWeight: '600',
        color: '#0F172A',
    },
    ruleDesc: {
        fontSize: 12,
        color: '#64748B',
        marginTop: 2,
    },
    ruleStatus: {
        backgroundColor: '#DCFCE7',
        paddingHorizontal: 8,
        paddingVertical: 3,
        borderRadius: 8,
    },
    ruleStatusText: {
        fontSize: 11,
        fontWeight: '700',
        color: '#15803D',
    },
    addRuleBtn: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 8,
        backgroundColor: '#EEF2FF',
        borderRadius: 16,
        paddingVertical: 14,
        marginTop: 14,
    },
    addRuleBtnText: {
        color: '#4F46E5',
        fontSize: 14,
        fontWeight: '700',
    },
});
