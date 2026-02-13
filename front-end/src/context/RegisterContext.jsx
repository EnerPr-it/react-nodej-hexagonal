import { createContext, useContext, useState } from "react";

const RegisterContext = createContext();

export const RegisterProvider = ({ children }) => {
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const [success, setSuccess] = useState(false);

    const register = async (email, password,nombre,apallido,alias) => {
        setLoading(true);
        setError(null);
        setSuccess(false);

        try {
            const res = await fetch("http://localhost:4000/api/auth/register", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                credentials: "include",
                body: JSON.stringify({ email, password, nombre, apallido, alias })
            });

            if (!res.ok) {
                const errorData = await res.json();
                throw new Error(errorData.error || "Registration failed");
            }

            setSuccess(true);
            return true;
        } catch (err) {
            setError(err.message);
            return false;
        } finally {
            setLoading(false);
        }
    };

    const clearMessages = () => {
        setError(null);
        setSuccess(false);
    };

    return (
        <RegisterContext.Provider value={{ register, loading, error, success, clearMessages }}>
            {children}
        </RegisterContext.Provider>
    );
};

// Hook cómodo
export const useRegister = () => useContext(RegisterContext);
