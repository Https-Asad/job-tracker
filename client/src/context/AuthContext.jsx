import { useCallback, useMemo, useState } from "react";
import { AuthContext } from "./authContext";
import { loginUser } from "../services/authService";

const readStoredUser = () => {
    try {
        const savedUser = localStorage.getItem("user");
        return savedUser ? JSON.parse(savedUser) : null;
    } catch {
        localStorage.removeItem("user");
        return null;
    }
};

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(readStoredUser);
    const [loading, setLoading] = useState(false);

    const login = useCallback(async (credentials) => {
        setLoading(true);

        try {
            const data = await loginUser(credentials);

            if (data?.token) {
                localStorage.setItem("token", data.token);
            }

            const userData = {
                id: data?.id,
                name: data?.name,
                email: data?.email
            };

            localStorage.setItem("user", JSON.stringify(userData));
            setUser(userData);

            return data;
        } finally {
            setLoading(false);
        }
    }, []);

    const logout = useCallback(() => {
        localStorage.removeItem("token");
        localStorage.removeItem("user");
        setUser(null);
    }, []);

    const value = useMemo(
        () => ({ user, login, logout, loading }),
        [user, login, logout, loading]
    );

    return (
        <AuthContext.Provider value={value}>
            {children}
        </AuthContext.Provider>
    );
};