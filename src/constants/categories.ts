import { ExpenseCategory } from '@/types/expense';

export const categories: Record<
    ExpenseCategory,
    {
        label: string;
        color: string;
        icon: string;
    }
> = {
    food: {
        label: 'Food',
        color: '#F97316',
        icon: 'restaurant-outline',
    },

    transport: {
        label: 'Transport',
        color: '#3B82F6',
        icon: 'car-outline',
    },

    shopping: {
        label: 'Shopping',
        color: '#8B5CF6',
        icon: 'bag-outline',
    },

    entertainment: {
        label: 'Entertainment',
        color: '#EC4899',
        icon: 'game-controller-outline',
    },

    health: {
        label: 'Health',
        color: '#10B981',
        icon: 'heart-outline',
    },

    housing: {
        label: 'Housing',
        color: '#64748B',
        icon: 'home-outline',
    },

    subscriptions: {
        label: 'Subscriptions',
        color: '#06B6D4',
        icon: 'repeat-outline',
    },

    other: {
        label: 'Other',
        color: '#94A3B8',
        icon: 'ellipsis-horizontal-outline',
    },
};