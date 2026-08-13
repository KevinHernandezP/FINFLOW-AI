import { mockExpenses } from '@/data/mockExpenses';
import { AiInsight, Expense, ExpenseCategory } from '@/types/expense';
import { create } from 'zustand';

const initialInsights: AiInsight[] = [
    {
        id: 'ins-1',
        title: 'Unused Streaming Subscriptions',
        description: 'You have 3 active streaming services costing $618 MXN/mo. You haven\'t used one in 45 days.',
        potentialSavings: 249,
        category: 'subscriptions',
        type: 'subscription',
        actionText: 'Cancel Netflix ($249 MXN)',
        applied: false,
    },
    {
        id: 'ins-2',
        title: 'Frequent Food Delivery',
        description: 'Food delivery spending is 28% higher this month. Replacing 2 weekly orders saves ~$960 MXN/mo.',
        potentialSavings: 960,
        category: 'food',
        type: 'waste',
        actionText: 'Set Food Delivery Limit',
        applied: false,
    },
    {
        id: 'ins-3',
        title: 'Rideshare Commute Optimizer',
        description: 'You spent $925 MXN on morning Uber rides. Booking 15 mins earlier lowers surge pricing by ~20%.',
        potentialSavings: 370,
        category: 'transport',
        type: 'trend',
        actionText: 'Schedule Morning Rides',
        applied: false,
    },
];

type ExpenseStore = {
    expenses: Expense[];
    insights: AiInsight[];
    selectedCategory: ExpenseCategory | 'all';
    searchQuery: string;
    monthlyBudget: number;
    
    // Actions
    addExpense: (expenseData: Omit<Expense, 'id'>) => void;
    deleteExpense: (id: string) => void;
    applyInsight: (id: string) => void;
    dismissInsight: (id: string) => void;
    setCategoryFilter: (category: ExpenseCategory | 'all') => void;
    setSearchQuery: (query: string) => void;
    
    // Getters / Computed
    getTotalSpent: () => number;
    getCategoryTotals: () => Record<ExpenseCategory, number>;
    getPotentialSavings: () => number;
};

export const useExpenseStore = create<ExpenseStore>((set, get) => ({
    expenses: mockExpenses,
    insights: initialInsights,
    selectedCategory: 'all',
    searchQuery: '',
    monthlyBudget: 12000,

    addExpense: (expenseData) => {
        const newExpense: Expense = {
            ...expenseData,
            id: Date.now().toString(),
        };
        set((state) => ({
            expenses: [newExpense, ...state.expenses],
        }));
    },

    deleteExpense: (id) => {
        set((state) => ({
            expenses: state.expenses.filter((e) => e.id !== id),
        }));
    },

    applyInsight: (id) => {
        set((state) => ({
            insights: state.insights.map((ins) =>
                ins.id === id ? { ...ins, applied: true } : ins
            ),
        }));
    },

    dismissInsight: (id) => {
        set((state) => ({
            insights: state.insights.filter((ins) => ins.id !== id),
        }));
    },

    setCategoryFilter: (category) => {
        set({ selectedCategory: category });
    },

    setSearchQuery: (query) => {
        set({ searchQuery: query });
    },

    getTotalSpent: () => {
        const { expenses } = get();
        return expenses.reduce((sum, item) => sum + item.amount, 0);
    },

    getCategoryTotals: () => {
        const { expenses } = get();
        const totals: Record<ExpenseCategory, number> = {
            food: 0,
            transport: 0,
            shopping: 0,
            entertainment: 0,
            health: 0,
            housing: 0,
            subscriptions: 0,
            other: 0,
        };
        expenses.forEach((item) => {
            if (totals[item.category] !== undefined) {
                totals[item.category] += item.amount;
            } else {
                totals.other += item.amount;
            }
        });
        return totals;
    },

    getPotentialSavings: () => {
        const { insights } = get();
        return insights
            .filter((ins) => !ins.applied)
            .reduce((sum, item) => sum + item.potentialSavings, 0);
    },
}));
