import { createContext } from "react";

export interface User {
    username: string,
    password?: string
    token?: string
}


export interface UserData {
    message: string,
    user: User
}

interface AuthContextType {
    user: User | null;
    token: string | null;
    loading: boolean;
    login: (token: string, user: User) => void;
    logout: () => void;
}

export const AuthContext = createContext<AuthContextType>({
    user: null,
    token: null,
    loading: true,
    login: () => { },
    logout: () => { },
});

export type JwtPayload = {
    exp: number;
};

export interface LoginRequest {
    username: string;
    password: string;
}

export interface FormState {
    inputUsername: string;
    inputPassword: string;
}

export interface InputErrors {
    username: boolean;
    password: boolean;
}

export interface PasswordFieldProps
    extends React.HTMLAttributes<HTMLDivElement> {
    errorMsg: string;
    viewPass: boolean;
    validData: boolean;
    showEyePass: boolean;
    hasError: boolean;
    setViewPass: (updater: (prevState: boolean) => boolean) => void;
    handleInputChange: (event: React.ChangeEvent<HTMLInputElement>) => void;
}

export interface InputFieldProps extends React.HTMLAttributes<HTMLDivElement> {
    handleInputChange: (event: React.ChangeEvent<HTMLInputElement>) => void;
    hasError: boolean;
}

export interface LoginFormProps {
    loading: boolean;
    setLoading: (loading: boolean) => void;
}
