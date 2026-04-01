import React, { createContext, useContext, useState, useEffect } from 'react';
import type { User } from '../types';
import { api } from '../lib/api';

interface AuthContextType {
    user: User | null;
    login: (email: string, password?: string) => Promise<void>;
    register: (name: string, email: string, password?: string) => Promise<void>;
    logout: () => void;
    isAuthenticated: boolean;
}

/**
 * AuthContext provides authentication state and methods to the application.
 * It uses LocalStorage to persist the user session for this MVP.
 */
const AuthContext = createContext<AuthContextType | undefined>(undefined);

/**
 * AuthProvider wraps the application and manages the user's session state.
 * It handles login, logout, and session persistence.
 */
export function AuthProvider({ children }: { children: React.ReactNode }) {
    const [user, setUser] = useState<User | null>(null);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        // Check local storage for existing session
        const storedUser = localStorage.getItem('homevault_user');
        const token = localStorage.getItem('homevault_token');
        if (storedUser && token) {
            setUser(JSON.parse(storedUser));
        } else {
            // Clean up if mismatched state
            localStorage.removeItem('homevault_user');
            localStorage.removeItem('homevault_token');
        }
        setIsLoading(false);
    }, []);

    const login = async (email: string, password?: string) => {
        try {
            const authPassword = password || 'password';

            // Try to login directly, no more auto-register fallback
            const response = await api.post('/auth/login', { data: { email, password: authPassword } });

            const { user: authUser, token } = response;

            const normalizedUser: User = {
                id: authUser.id,
                name: email.split('@')[0],
                email: authUser.email
            };

            setUser(normalizedUser);
            localStorage.setItem('homevault_user', JSON.stringify(normalizedUser));
            localStorage.setItem('homevault_token', token);
        } catch (error: unknown) {
            console.error('Authentication error:', error);
            // Re-throw so the UI can display the error message
            throw new Error(error instanceof Error ? error.message : "Failed to log in");
        }
    };

    const register = async (name: string, email: string, password?: string) => {
        try {
            const authPassword = password || 'password';

            // Wait, the backend currently accepts { email, password }. 
            // We should just pass email and password for now to /auth/register since backend doesn't take name yet.
            const response = await api.post('/auth/register', { data: { email, password: authPassword } });

            const { user: authUser, token } = response;

            const normalizedUser: User = {
                id: authUser.id,
                name: name || email.split('@')[0],
                email: authUser.email
            };

            setUser(normalizedUser);
            localStorage.setItem('homevault_user', JSON.stringify(normalizedUser));
            localStorage.setItem('homevault_token', token);
        } catch (error: unknown) {
            console.error('Registration error:', error);
            throw new Error(error instanceof Error ? error.message : "Failed to register account");
        }
    };

    const logout = () => {
        setUser(null);
        localStorage.removeItem('homevault_user');
        localStorage.removeItem('homevault_token');
    };

    if (isLoading) {
        return <div className="min-h-screen flex items-center justify-center">Loading...</div>;
    }

    return (
        <AuthContext.Provider value={{ user, login, register, logout, isAuthenticated: !!user }}>
            {children}
        </AuthContext.Provider>
    );
}

export function useAuth() {
    const context = useContext(AuthContext);
    if (context === undefined) {
        throw new Error('useAuth must be used within an AuthProvider');
    }
    return context;
}
