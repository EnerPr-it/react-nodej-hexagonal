import { createContext, useContext, useEffect, useState } from "react";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    // 🔐 verificar sesión al cargar la app
    useEffect(() => {
        fetch("http://localhost:4000/api/home", {
            credentials: "include"
        })
            .then(res => {
                if (!res.ok) throw new Error();
                return res.json();
            })
            .then(data => setUser(data))
            .catch(() => setUser(null))
            .finally(() => setLoading(false));
    }, []);

    const login = async (email, password) => {
        const res = await fetch("http://localhost:4000/api/auth/login", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            credentials: "include",
            body: JSON.stringify({ email, password })
        });

        if (!res.ok) throw new Error("Login failed");

        const me = await fetch("http://localhost:4000/api/home", {
            credentials: "include"
        });

        const data = await me.json();
        console.log("Logged in user:", data);
        setUser(data);
    };

    const logout = async () => {
        await fetch("http://localhost:4000/api/auth/logout", {
            method: "POST",
            credentials: "include"
        });

        setUser(null);
    };

    return (
        <AuthContext.Provider value={{ user, loading, login, logout }}>
            {children}
        </AuthContext.Provider>
    );
};

// Hook cómodo
export const useAuth = () => useContext(AuthContext);
