import { useExpenseStore } from '@/stores/useExpenseStore';
import { AiInsight } from '@/types/expense';
import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

type Props = {
    insight: AiInsight;
};

export function SavingsOpportunityCard({ insight }: Props) {
    const applyInsight = useExpenseStore((s) => s.applyInsight);
    const dismissInsight = useExpenseStore((s) => s.dismissInsight);

    const isApplied = insight.applied;

    return (
        <View style={[styles.card, isApplied && styles.cardApplied]}>
            <View style={styles.headerRow}>
                <View style={styles.iconContainer}>
                    <Ionicons
                        name={isApplied ? 'checkmark-circle' : 'sparkles'}
                        size={20}
                        color={isApplied ? '#10B981' : '#8B5CF6'}
                    />
                </View>

                <View style={styles.titleWrapper}>
                    <Text style={styles.title}>{insight.title}</Text>
                    <View style={styles.savingsPill}>
                        <Text style={styles.savingsPillText}>
                            Save ${insight.potentialSavings} MXN/mo
                        </Text>
                    </View>
                </View>

                {!isApplied && (
                    <TouchableOpacity
                        style={styles.dismissBtn}
                        onPress={() => dismissInsight(insight.id)}
                        hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
                    >
                        <Ionicons name="close-circle-outline" size={20} color="#94A3B8" />
                    </TouchableOpacity>
                )}
            </View>

            <Text style={styles.description}>{insight.description}</Text>

            <View style={styles.actionRow}>
                <TouchableOpacity
                    style={[styles.actionBtn, isApplied && styles.actionBtnApplied]}
                    disabled={isApplied}
                    onPress={() => applyInsight(insight.id)}
                >
                    <Ionicons
                        name={isApplied ? 'checkmark' : 'flash-outline'}
                        size={16}
                        color={isApplied ? '#059669' : '#FFFFFF'}
                    />
                    <Text style={[styles.actionBtnText, isApplied && styles.actionBtnTextApplied]}>
                        {isApplied ? 'Savings Action Applied' : insight.actionText}
                    </Text>
                </TouchableOpacity>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    card: {
        backgroundColor: '#EEF2FF',
        borderColor: '#C7D2FE',
        borderWidth: 1,
        borderRadius: 20,
        padding: 18,
        marginBottom: 14,
    },
    cardApplied: {
        backgroundColor: '#ECFDF5',
        borderColor: '#A7F3D0',
    },
    headerRow: {
        flexDirection: 'row',
        alignItems: 'flex-start',
        gap: 12,
        marginBottom: 10,
    },
    iconContainer: {
        width: 36,
        height: 36,
        borderRadius: 12,
        backgroundColor: '#FFFFFF',
        alignItems: 'center',
        justifyContent: 'center',
    },
    titleWrapper: {
        flex: 1,
    },
    title: {
        fontSize: 16,
        fontWeight: '700',
        color: '#1E1B4B',
        marginBottom: 4,
    },
    savingsPill: {
        alignSelf: 'flex-start',
        backgroundColor: '#DBEAFE',
        paddingHorizontal: 8,
        paddingVertical: 2,
        borderRadius: 8,
    },
    savingsPillText: {
        fontSize: 11,
        fontWeight: '700',
        color: '#1D4ED8',
    },
    dismissBtn: {
        padding: 2,
    },
    description: {
        fontSize: 13,
        color: '#3730A3',
        lineHeight: 19,
        marginBottom: 14,
    },
    actionRow: {
        flexDirection: 'row',
        justifyContent: 'flex-end',
    },
    actionBtn: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 6,
        backgroundColor: '#6366F1',
        paddingHorizontal: 14,
        paddingVertical: 10,
        borderRadius: 12,
    },
    actionBtnApplied: {
        backgroundColor: '#D1FAE5',
    },
    actionBtnText: {
        color: '#FFFFFF',
        fontSize: 13,
        fontWeight: '700',
    },
    actionBtnTextApplied: {
        color: '#059669',
    },
});
