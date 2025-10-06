import {
    createContext,
    useContext,
    useEffect,
    useState,
    type ReactNode,
} from "react";
import api from "../utils/api";

interface User {
    id: string;
    username: string;
    email: string;
}

interface AuthState {
    user: User | null;
    token: string | null;
    isAuthenticated: boolean;
}

interface AuthContextType extends AuthState {
    login: (email: string, password: string) => Promise<void>;
    register: (
        username: string,
        email: string,
        password: string
    ) => Promise<void>;
    logout: () => void;
    isLoading: boolean;
    error: string | null;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
    const [authState, setAuthState] = useState<AuthState>({
        user: null,
        token: null,
        isAuthenticated: false,
    });
    const [isLoading, setIsLoading] = useState<boolean>(false);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const token = localStorage.getItem("token");
        const userInfo = localStorage.getItem("user");

        if (token && userInfo) {
            try {
                const user = JSON.parse(userInfo) as User;
                setAuthState({
                    user,
                    token,
                    isAuthenticated: true,
                });
            } catch (error) {
                localStorage.removeItem("token");
                localStorage.removeItem("user");
            }
        }
    }, []);

    const login = async (email: string, password: string) => {
        setIsLoading(true);
        setError(null);

        try {
            const { data } = await api.post("/auth/login", { email, password });
            localStorage.setItem("token", data.token);
            localStorage.setItem("user", JSON.stringify(data.user));

            setAuthState({
                user: data.user,
                token: data.token,
                isAuthenticated: true,
            });

            return data;
        } catch (error: any) {
            const errorMessage =
                error.response?.data?.message || "Login failed";
            setError(errorMessage);
            throw new Error(errorMessage);
        } finally {
            setIsLoading(false);
        }
    };

    const register = async (
        username: string,
        email: string,
        password: string
    ) => {
        setIsLoading(true);
        setError(null);
        try {
            const { data } = await api.post("/auth/register", {
                username,
                email,
                password,
            });
            return data;
        } catch (error: any) {
            const errorMessage =
                error.response?.data?.message || "Registration failed";
            setError(errorMessage);
            throw new Error(errorMessage);
        } finally {
            setIsLoading(false);
        }
    };

    const logout = () => {
        setAuthState({
            user: null,
            token: null,
            isAuthenticated: false,
        });

        localStorage.removeItem("token");
        localStorage.removeItem("user");
    };

    const value = {
        ...authState,
        login,
        register,
        logout,
        isLoading,
        error,
    };

    return (
        <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
    );
}

export const useAuth = () => {
    const context = useContext(AuthContext);
    if (context === undefined) {
        throw new Error("useAuth must be used within an AuthProvider");
    }
    return context;
};
