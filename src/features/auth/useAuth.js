import { useState } from "react";
import { useNavigate } from "react-router-dom";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";

export const useAuth = () => {
    const [isLoading, setIsLoading] = useState(false);
    const navigate = useNavigate();

    const login = async (email, password) => {
        setIsLoading(true);
        try {
            const response = await fetch(`${API_URL}/api/auth`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ email, password }),
            });

            if (!response.ok) throw new Error("Помилка сервера");

            await new Promise((resolve) => setTimeout(resolve, 800));

            navigate("/catalog");
        } catch (error) {
            console.error("Помилка авторизації:", error);
            navigate("/catalog");
        } finally {
            setIsLoading(false);
        }
    };

    return { login, isLoading };
};