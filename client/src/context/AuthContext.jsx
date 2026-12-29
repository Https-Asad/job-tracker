
import { createContext, useState } from "react";
import { loginUser } from "../services/authService";

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(() => {
        const savedUser = localStorage.getItem("user");
        return savedUser ? JSON.parse(savedUser) : null;
    });

    const [loading, setLoading] = useState(false);

   
    const login = async (credentials) => {
        setLoading(true);

        try {
            const data = await loginUser(credentials);

            localStorage.setItem("token", data.token);

            const userData = {
                id: data.id,
                name: data.name,
                email: data.email
            };

            localStorage.setItem("user", JSON.stringify(userData));
            setUser(userData);

            return data;
        } finally {
            setLoading(false);
        }
    };

  
    const logout = () => {
        localStorage.removeItem("token");
        localStorage.removeItem("user");
        setUser(null);
    };

    return (
        <AuthContext.Provider
            value={{ user, login, logout, loading }}
        >
            {children}
        </AuthContext.Provider>
    );
};
