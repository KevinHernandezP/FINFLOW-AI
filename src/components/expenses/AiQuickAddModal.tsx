import { categories } from '@/constants/categories';
import { aiCategorizeExpense, AiParseResult } from '@/services/aiCategorizer';
import { useExpenseStore } from '@/stores/useExpenseStore';
import { ExpenseCategory } from '@/types/expense';
import { Ionicons } from '@expo/vector-icons';
import React, { useEffect, useState } from 'react';
import {
    Modal,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from 'react-native';

type Props = {
    visible: boolean;
    onClose: () => void;
};

export function AiQuickAddModal({ visible, onClose }: Props) {
    const addExpense = useExpenseStore((s) => s.addExpense);
    const [rawInput, setRawInput] = useState('');
    const [customAmount, setCustomAmount] = useState('');
    const [aiResult, setAiResult] = useState<AiParseResult | null>(null);
    const [selectedCat, setSelectedCat] = useState<ExpenseCategory | null>(null);

    // Run AI categorizer as text changes
    useEffect(() => {
        if (rawInput.trim().length > 2) {
            const amountNum = customAmount ? parseFloat(customAmount) : undefined;
            const parsed = aiCategorizeExpense(rawInput, amountNum);
            setAiResult(parsed);
            setSelectedCat(parsed.category);
        } else {
            setAiResult(null);
            setSelectedCat(null);
        }
    }, [rawInput, customAmount]);

    const handleSave = () => {
        if (!rawInput.trim() && !customAmount) return;

        const parsed = aiCategorizeExpense(
            rawInput || 'Quick Purchase',
            customAmount ? parseFloat(customAmount) : undefined
        );

        const categoryToUse = selectedCat || parsed.category;
        const amountToUse = customAmount ? parseFloat(customAmount) : parsed.amount;

        addExpense({
            merchant: parsed.merchant || 'Expense',
            amount: amountToUse > 0 ? amountToUse : 100,
            currency: 'MXN',
            category: categoryToUse,
            date: new Date().toISOString().split('T')[0],
            aiCategorized: true,
            confidence: parsed.confidence,
            description: parsed.description,
        });

        // Reset
        setRawInput('');
        setCustomAmount('');
        setAiResult(null);
        onClose();
    };

    const handlePresetClick = (text: string, amount: string) => {
        setRawInput(text);
        setCustomAmount(amount);
    };

    const categoryInfo = selectedCat ? categories[selectedCat] : null;

    return (
        <Modal
            visible={visible}
            animationType="slide"
            transparent={true}
            onRequestClose={onClose}
        >
            <View style={styles.overlay}>
                <View style={styles.modalContent}>
                    {/* Header */}
                    <View style={styles.header}>
                        <View style={styles.headerTitleRow}>
                            <View style={styles.sparkleBg}>
                                <Ionicons name="sparkles" size={18} color="#8B5CF6" />
                            </View>
                            <Text style={styles.modalTitle}>AI Expense Recorder</Text>
                        </View>

                        <TouchableOpacity onPress={onClose} style={styles.closeBtn}>
                            <Ionicons name="close" size={22} color="#64748B" />
                        </TouchableOpacity>
                    </View>

                    <ScrollView showsVerticalScrollIndicator={false}>
                        <Text style={styles.instruction}>
                            Type your expense naturally or pick a quick preset. AI will auto-categorize it!
                        </Text>

                        {/* Input Box */}
                        <View style={styles.inputContainer}>
                            <Ionicons name="sparkles-outline" size={20} color="#8B5CF6" style={styles.inputIcon} />
                            <TextInput
                                style={styles.textInput}
                                placeholder='e.g., "Starbucks coffee $120" or "Uber ride"'
                                placeholderTextColor="#94A3B8"
                                value={rawInput}
                                onChangeText={setRawInput}
                                autoFocus={true}
                            />
                        </View>

                        <View style={styles.amountInputRow}>
                            <Text style={styles.fieldLabel}>Exact Amount (optional):</Text>
                            <View style={styles.amountInputWrapper}>
                                <Text style={styles.currencySymbol}>$</Text>
                                <TextInput
                                    style={styles.amountInput}
                                    placeholder="0.00"
                                    placeholderTextColor="#94A3B8"
                                    keyboardType="numeric"
                                    value={customAmount}
                                    onChangeText={setCustomAmount}
                                />
                                <Text style={styles.currencyLabel}>MXN</Text>
                            </View>
                        </View>

                        {/* Quick Presets */}
                        <Text style={styles.presetsLabel}>Quick Presets:</Text>
                        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.presetsScroll}>
                            <TouchableOpacity
                                style={styles.presetChip}
                                onPress={() => handlePresetClick('Starbucks Latte', '125')}
                            >
                                <Text style={styles.presetText}>☕ Starbucks ($125)</Text>
                            </TouchableOpacity>

                            <TouchableOpacity
                                style={styles.presetChip}
                                onPress={() => handlePresetClick('Uber ride to office', '190')}
                            >
                                <Text style={styles.presetText}>🚗 Uber ($190)</Text>
                            </TouchableOpacity>

                            <TouchableOpacity
                                style={styles.presetChip}
                                onPress={() => handlePresetClick('Netflix monthly', '249')}
                            >
                                <Text style={styles.presetText}>🎬 Netflix ($249)</Text>
                            </TouchableOpacity>

                            <TouchableOpacity
                                style={styles.presetChip}
                                onPress={() => handlePresetClick('Tacos dinner with friends', '320')}
                            >
                                <Text style={styles.presetText}>🌮 Tacos ($320)</Text>
                            </TouchableOpacity>
                        </ScrollView>

                        {/* AI Detection Result Box */}
                        {aiResult && categoryInfo && (
                            <View style={styles.aiResultCard}>
                                <View style={styles.aiResultHeader}>
                                    <View style={styles.aiBadgeHeader}>
                                        <Ionicons name="sparkles" size={12} color="#8B5CF6" />
                                        <Text style={styles.aiBadgeText}>{aiResult.confidence}% AI Confidence</Text>
                                    </View>
                                    <Text style={styles.aiPredictedLabel}>AI Prediction</Text>
                                </View>

                                <View style={styles.aiCategoryRow}>
                                    <View style={[styles.catIcon, { backgroundColor: `${categoryInfo.color}20` }]}>
                                        <Ionicons
                                            name={categoryInfo.icon as keyof typeof Ionicons.glyphMap}
                                            size={22}
                                            color={categoryInfo.color}
                                        />
                                    </View>
                                    <View style={styles.catDetails}>
                                        <Text style={styles.catName}>{categoryInfo.label}</Text>
                                        <Text style={styles.merchantParsed}>{aiResult.merchant} • ${aiResult.amount} MXN</Text>
                                    </View>
                                </View>

                                <Text style={styles.aiNoteText}>{aiResult.aiNote}</Text>
                            </View>
                        )}

                        {/* Manual Category Selection */}
                        <Text style={styles.categoryPickerLabel}>Change Category:</Text>
                        <View style={styles.categoryGrid}>
                            {(Object.keys(categories) as ExpenseCategory[]).map((catKey) => {
                                const info = categories[catKey];
                                const isSelected = selectedCat === catKey;
                                return (
                                    <TouchableOpacity
                                        key={catKey}
                                        style={[
                                            styles.catChip,
                                            isSelected && { backgroundColor: `${info.color}20`, borderColor: info.color }
                                        ]}
                                        onPress={() => setSelectedCat(catKey)}
                                    >
                                        <Ionicons
                                            name={info.icon as keyof typeof Ionicons.glyphMap}
                                            size={16}
                                            color={isSelected ? info.color : '#64748B'}
                                        />
                                        <Text style={[styles.catChipText, isSelected && { color: info.color, fontWeight: '700' }]}>
                                            {info.label}
                                        </Text>
                                    </TouchableOpacity>
                                );
                            })}
                        </View>
                    </ScrollView>

                    {/* Actions */}
                    <View style={styles.footer}>
                        <TouchableOpacity style={styles.cancelBtn} onPress={onClose}>
                            <Text style={styles.cancelBtnText}>Cancel</Text>
                        </TouchableOpacity>

                        <TouchableOpacity style={styles.saveBtn} onPress={handleSave}>
                            <Ionicons name="checkmark-circle" size={18} color="#FFFFFF" />
                            <Text style={styles.saveBtnText}>Save Expense</Text>
                        </TouchableOpacity>
                    </View>
                </View>
            </View>
        </Modal>
    );
}

const styles = StyleSheet.create({
    overlay: {
        flex: 1,
        backgroundColor: 'rgba(15, 23, 42, 0.6)',
        justifyContent: 'flex-end',
    },
    modalContent: {
        backgroundColor: '#FFFFFF',
        borderTopLeftRadius: 28,
        borderTopRightRadius: 28,
        padding: 24,
        maxHeight: '90%',
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 16,
    },
    headerTitleRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 10,
    },
    sparkleBg: {
        width: 36,
        height: 36,
        borderRadius: 12,
        backgroundColor: '#F3E8FF',
        alignItems: 'center',
        justifyContent: 'center',
    },
    modalTitle: {
        fontSize: 20,
        fontWeight: '700',
        color: '#0F172A',
    },
    closeBtn: {
        padding: 4,
    },
    instruction: {
        fontSize: 13,
        color: '#64748B',
        marginBottom: 16,
        lineHeight: 18,
    },
    inputContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#F8FAFC',
        borderWidth: 1.5,
        borderColor: '#E2E8F0',
        borderRadius: 16,
        paddingHorizontal: 14,
        height: 52,
        marginBottom: 14,
    },
    inputIcon: {
        marginRight: 10,
    },
    textInput: {
        flex: 1,
        fontSize: 15,
        color: '#0F172A',
    },
    amountInputRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 16,
    },
    fieldLabel: {
        fontSize: 13,
        fontWeight: '600',
        color: '#475569',
    },
    amountInputWrapper: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#F1F5F9',
        borderRadius: 12,
        paddingHorizontal: 12,
        height: 40,
    },
    currencySymbol: {
        fontSize: 14,
        fontWeight: '700',
        color: '#0F172A',
        marginRight: 4,
    },
    amountInput: {
        fontSize: 15,
        fontWeight: '700',
        color: '#0F172A',
        minWidth: 60,
    },
    currencyLabel: {
        fontSize: 11,
        color: '#64748B',
        marginLeft: 4,
    },
    presetsLabel: {
        fontSize: 12,
        fontWeight: '600',
        color: '#64748B',
        marginBottom: 8,
    },
    presetsScroll: {
        marginBottom: 16,
    },
    presetChip: {
        backgroundColor: '#EEF2FF',
        borderRadius: 14,
        paddingHorizontal: 12,
        paddingVertical: 8,
        marginRight: 8,
    },
    presetText: {
        fontSize: 12,
        fontWeight: '600',
        color: '#4F46E5',
    },
    aiResultCard: {
        backgroundColor: '#FAF5FF',
        borderColor: '#E9D5FF',
        borderWidth: 1.5,
        borderRadius: 20,
        padding: 16,
        marginBottom: 18,
    },
    aiResultHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 12,
    },
    aiBadgeHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 4,
        backgroundColor: '#F3E8FF',
        paddingHorizontal: 8,
        paddingVertical: 4,
        borderRadius: 10,
    },
    aiBadgeText: {
        fontSize: 11,
        fontWeight: '700',
        color: '#7C3AED',
    },
    aiPredictedLabel: {
        fontSize: 11,
        color: '#9333EA',
        fontWeight: '600',
    },
    aiCategoryRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12,
        marginBottom: 10,
    },
    catIcon: {
        width: 44,
        height: 44,
        borderRadius: 14,
        alignItems: 'center',
        justifyContent: 'center',
    },
    catDetails: {
        flex: 1,
    },
    catName: {
        fontSize: 16,
        fontWeight: '700',
        color: '#0F172A',
    },
    merchantParsed: {
        fontSize: 13,
        color: '#64748B',
    },
    aiNoteText: {
        fontSize: 12,
        color: '#6B21A8',
        lineHeight: 17,
        backgroundColor: '#FFFFFF',
        padding: 10,
        borderRadius: 10,
    },
    categoryPickerLabel: {
        fontSize: 12,
        fontWeight: '600',
        color: '#64748B',
        marginBottom: 8,
    },
    categoryGrid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: 8,
        marginBottom: 20,
    },
    catChip: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 6,
        backgroundColor: '#F8FAFC',
        borderWidth: 1,
        borderColor: '#E2E8F0',
        borderRadius: 12,
        paddingHorizontal: 10,
        paddingVertical: 6,
    },
    catChipText: {
        fontSize: 12,
        color: '#475569',
    },
    footer: {
        flexDirection: 'row',
        gap: 12,
        paddingTop: 12,
        borderTopWidth: 1,
        borderTopColor: '#F1F5F9',
    },
    cancelBtn: {
        flex: 1,
        height: 48,
        borderRadius: 16,
        backgroundColor: '#F1F5F9',
        alignItems: 'center',
        justifyContent: 'center',
    },
    cancelBtnText: {
        fontSize: 15,
        fontWeight: '600',
        color: '#64748B',
    },
    saveBtn: {
        flex: 2,
        height: 48,
        borderRadius: 16,
        backgroundColor: '#6366F1',
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 8,
    },
    saveBtnText: {
        fontSize: 15,
        fontWeight: '700',
        color: '#FFFFFF',
    },
});
