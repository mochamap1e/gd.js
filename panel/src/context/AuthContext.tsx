import { useState, useEffect, useContext, createContext } from "react";
import { useNavigate } from "react-router";

import { api } from "@panel/lib/api";

import type { ReactNode } from "react";

type User = Awaited<ReturnType<typeof api.panel.me.get>>["data"];

const AuthContext = createContext<{ user: User; loading: boolean } | null>(null);
const authPage = "/auth";

export function AuthProvider({ children }: { children: ReactNode }) {
    const [user, setUser] = useState<User>(null);
    const [loading, setLoading] = useState(true);

    const navigate = useNavigate();

    useEffect(() => {
        async function authenticate() {
            try {
                const { data } = await api.panel.me.get();

                if (!data) { navigate(authPage); return; }

                setUser(data);
            } catch {
                navigate(authPage);
            } finally {
                setLoading(false);
            }
        }

        authenticate();
    }, []);

    return (
        <AuthContext.Provider value={{ user, loading }}>
            {children}
        </AuthContext.Provider>
    );
}

export function useAuth() {
    const context = useContext(AuthContext);

    if (!context) throw new Error("useAuth must be used inside an AuthProvider");

    return context;
}