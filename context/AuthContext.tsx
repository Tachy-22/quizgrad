"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import { onAuthStateChanged, User, signInWithCustomToken } from "firebase/auth";
import { auth } from "@/lib/firebase";

interface UserProfile {
    uid: string;
    email: string | null;
}

interface AuthContextType {
    user: UserProfile | null;
    loading: boolean;
    login: (email: string, password: string) => Promise<{ success: boolean; error?: string; uid?: string }>;
    logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType>({
    user: null,
    loading: true,
    login: async () => ({ success: false }),
    logout: async () => { },
});

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
    const [user, setUser] = useState<UserProfile | null>(null);
    const [loading, setLoading] = useState(true);

    // Helper to get cookie
    const getCookie = (name: string) => {
        const value = `; ${document.cookie}`;
        const parts = value.split(`; ${name}=`);
        if (parts.length === 2) return parts.pop()?.split(";").shift();
    };

    useEffect(() => {
        // 1. Initial check from cookies (faster for UI hydration)
        const cachedUser = getCookie("quizgrad_user");
        if (cachedUser) {
            try {
                setUser(JSON.parse(decodeURIComponent(cachedUser)));
            } catch (e) {
                console.error("Failed to parse cached user");
            }
        }

        // 2. Synchronize with Firebase Auth State
        const unsubscribe = onAuthStateChanged(auth, (firebaseUser) => {
            if (firebaseUser) {
                setUser({ uid: firebaseUser.uid, email: firebaseUser.email });
            } else if (!cachedUser) {
                // Only clear if no cookie exists, to avoid flicker during slow SDK init
                setUser(null);
            }
            setLoading(false);
        });

        return () => unsubscribe();
    }, []);

    const login = async (email: string, password: string) => {
        try {
            const response = await fetch("/api/login", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ email, password }),
            });

            const data = await response.json();
            if (data.success) {
                setUser({ uid: data.uid, email: data.email });
                return { success: true, uid: data.uid };
            } else {
                return { success: false, error: data.error };
            }
        } catch (error: any) {
            return { success: false, error: "Connection error" };
        }
    };

    const logout = async () => {
        await fetch("/api/logout", { method: "POST" });
        setUser(null);
    };

    return (
        <AuthContext.Provider value={{ user, loading, login, logout }}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => useContext(AuthContext);
