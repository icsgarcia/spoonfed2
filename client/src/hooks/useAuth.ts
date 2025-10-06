import api from "../utils/api";
import { useMutation } from "@tanstack/react-query";
import { useNavigate } from "react-router";

interface LoginData {
    email: string;
    password: string;
}

interface RegisterData {
    username: string;
    email: string;
    password: string;
}

const loginUser = async (loginData: LoginData) => {
    const { data } = await api.post("/auth/login", loginData);
    return data;
};
const registerUser = async (registerData: RegisterData) => {
    const { data } = await api.post("/auth/register", registerData);
    return data;
};

export const useLogin = () => {
    const navigate = useNavigate();

    return useMutation({
        mutationFn: loginUser,
        onSuccess: () => {
            navigate("/home");
        },
    });
};

export const useRegister = () => {
    const navigate = useNavigate();

    return useMutation({
        mutationFn: registerUser,
        onSuccess: () => {
            navigate("/login");
        },
    });
};
