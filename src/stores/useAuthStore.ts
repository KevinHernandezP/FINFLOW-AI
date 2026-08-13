import AsyncStorage from '@react-native-async-storage/async-storage';
import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';

export type User = {
    id: string;
    name: string;
    email: string;
};

export type RegisteredUser = User & {
    password: string;
};

type AuthState = {
    user: User | null;
    isAuthenticated: boolean;
    registeredUsers: RegisteredUser[];
    
    // Actions
    login: (email: string, password: string) => { success: boolean; error?: string };
    register: (name: string, email: string, password: string) => { success: boolean; error?: string };
    logout: () => void;
    demoLogin: () => void;
};

const DEFAULT_DEMO_USER: RegisteredUser = {
    id: 'demo-user-1',
    name: 'Alex Johnson',
    email: 'alex@finflow.ai',
    password: 'password123',
};

export const useAuthStore = create<AuthState>()(
    persist(
        (set, get) => ({
            user: null,
            isAuthenticated: false,
            registeredUsers: [DEFAULT_DEMO_USER],

            login: (email, password) => {
                const cleanEmail = email.trim().toLowerCase();
                const cleanPassword = password.trim();

                if (!cleanEmail || !cleanPassword) {
                    return { success: false, error: 'Please enter both email and password.' };
                }

                const { registeredUsers } = get();
                const foundUser = registeredUsers.find(
                    (u) => u.email.toLowerCase() === cleanEmail
                );

                if (!foundUser) {
                    // For flexible testing: if no user is found, auto-create account or reject
                    return { success: false, error: 'No account found with this email. Please sign up!' };
                }

                if (foundUser.password !== cleanPassword) {
                    return { success: false, error: 'Incorrect password. Try again!' };
                }

                const loggedInUser: User = {
                    id: foundUser.id,
                    name: foundUser.name,
                    email: foundUser.email,
                };

                set({ user: loggedInUser, isAuthenticated: true });
                return { success: true };
            },

            register: (name, email, password) => {
                const cleanName = name.trim();
                const cleanEmail = email.trim().toLowerCase();
                const cleanPassword = password.trim();

                if (!cleanName || !cleanEmail || !cleanPassword) {
                    return { success: false, error: 'All fields are required.' };
                }

                if (cleanPassword.length < 4) {
                    return { success: false, error: 'Password must be at least 4 characters long.' };
                }

                const { registeredUsers } = get();
                const existing = registeredUsers.find(
                    (u) => u.email.toLowerCase() === cleanEmail
                );

                if (existing) {
                    return { success: false, error: 'An account with this email already exists. Please log in!' };
                }

                const newUser: RegisteredUser = {
                    id: Date.now().toString(),
                    name: cleanName,
                    email: cleanEmail,
                    password: cleanPassword,
                };

                const sessionUser: User = {
                    id: newUser.id,
                    name: newUser.name,
                    email: newUser.email,
                };

                set((state) => ({
                    registeredUsers: [...state.registeredUsers, newUser],
                    user: sessionUser,
                    isAuthenticated: true,
                }));

                return { success: true };
            },

            logout: () => {
                set({ user: null, isAuthenticated: false });
            },

            demoLogin: () => {
                set({
                    user: {
                        id: DEFAULT_DEMO_USER.id,
                        name: DEFAULT_DEMO_USER.name,
                        email: DEFAULT_DEMO_USER.email,
                    },
                    isAuthenticated: true,
                });
            },
        }),
        {
            name: 'finflow-auth-storage',
            storage: createJSONStorage(() => AsyncStorage),
        }
    )
);
