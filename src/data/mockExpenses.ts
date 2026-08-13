import { Expense } from '@/types/expense';

export const mockExpenses: Expense[] = [
    {
        id: '1',
        merchant: 'Uber',
        description: 'Ride to work',
        amount: 185,
        currency: 'MXN',
        category: 'transport',
        date: '2026-08-12',
    },
    {
        id: '2',
        merchant: 'Starbucks',
        description: 'Coffee',
        amount: 120,
        currency: 'MXN',
        category: 'food',
        date: '2026-08-11',
    },
    {
        id: '3',
        merchant: 'Netflix',
        amount: 249,
        currency: 'MXN',
        category: 'subscriptions',
        date: '2026-08-10',
    },
    {
        id: '4',
        merchant: 'Amazon',
        description: 'Electronics',
        amount: 720,
        currency: 'MXN',
        category: 'shopping',
        date: '2026-08-09',
    },
    {
        id: '5',
        merchant: 'Rappi',
        description: 'Dinner',
        amount: 340,
        currency: 'MXN',
        category: 'food',
        date: '2026-08-08',
    },
];