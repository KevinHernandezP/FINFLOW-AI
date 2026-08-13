export type ExpenseCategory =
    | 'food'
    | 'transport'
    | 'shopping'
    | 'entertainment'
    | 'health'
    | 'housing'
    | 'subscriptions'
    | 'other';

export type Expense = {
    id: string;
    merchant: string;
    description?: string;
    amount: number;
    currency: string;
    category: ExpenseCategory;
    date: string;
    aiCategorized?: boolean;
    confidence?: number;
    aiNote?: string;
};

export type AiInsight = {
    id: string;
    title: string;
    description: string;
    potentialSavings: number;
    category: ExpenseCategory;
    type: 'subscription' | 'trend' | 'waste' | 'tip';
    actionText: string;
    applied?: boolean;
    dismissed?: boolean;
};