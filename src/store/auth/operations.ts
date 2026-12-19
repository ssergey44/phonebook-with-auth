import { createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";
import type { RootState } from "../store";

export interface User {
    name: string | null;
    email: string | null;
}

export interface RegisterCredentials {
    name: string;
    email: string;
    password: string;
}

export interface LoginCredentials {
    email: string;
    password: string;
}

export interface AuthRes {
    user: User;
    token: string;
}

const authApi = axios.create({
    baseURL: "https://connections-api.goit.global/",
});

const setAuthHeader = (token: string) => {
    authApi.defaults.headers.common.Authorization = `Bearer ${token}`;
};

const clearAuthHeader = () => {
    delete authApi.defaults.headers.common.Authorization;
};

const getErrorMessage = (error: unknown, fallback: string): string => {
    if (axios.isAxiosError<{ message?: string }>(error)) {
        return error.response?.data?.message ?? error.message ?? fallback;
    }
    return error instanceof Error ? error.message : fallback;
};

export const register = createAsyncThunk<
    AuthRes,
    RegisterCredentials,
    { rejectValue: string }
>("auth/register", async (creadentials, thunkAPI) => {
    try {
        const res = await authApi.post<AuthRes>("/users/signup", creadentials);
        setAuthHeader(res.data.token);
        return res.data;
    } catch (error) {
        return thunkAPI.rejectWithValue(getErrorMessage(error, "Registration failed."));
    }
});

export const login = createAsyncThunk<
    AuthRes,
    LoginCredentials,
    { rejectValue: string }
>("auth/login", async (creadentials, thunkAPI) => {
    try {
        const res = await authApi.post<AuthRes>("/users/login", creadentials);
        setAuthHeader(res.data.token);
        return res.data;
    } catch (error) {
        return thunkAPI.rejectWithValue(getErrorMessage(error, "Login failed."));
    }
});

export const logout = createAsyncThunk<void, void, { rejectValue: string }>(
    "auth/logout",
    async (_, thunkAPI) => {
        try {
            await authApi.post("/users/logout");
        } catch (error) {
            clearAuthHeader();
            return thunkAPI.rejectWithValue(getErrorMessage(error, "Logout failed."));
        }
        clearAuthHeader();
    },
);

export const refresh = createAsyncThunk<
    User,
    void,
    { state: RootState; rejectValue: string }
>("auth/refresh", async (_, thunkAPI) => {
    const state = thunkAPI.getState();
    const persistedToken = state.auth.token;
    try {
        // The thunk condition prevents this operation from running without a token.
        if (persistedToken === null) return thunkAPI.rejectWithValue("No saved session.");
        setAuthHeader(persistedToken);
        const res = await authApi.get<User>("/users/current");
        return res.data;
    } catch (error) {
        clearAuthHeader();
        return thunkAPI.rejectWithValue(getErrorMessage(error, "Session refresh failed."));
    }
}, {
    condition: (_, { getState }) => getState().auth.token !== null,
});
