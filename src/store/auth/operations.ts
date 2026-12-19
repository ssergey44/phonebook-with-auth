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

axios.defaults.baseURL = "https://connections-api.goit.global/";

const setAuthHeader = (token: string) => {
    axios.defaults.headers.common.Authorization = `Bearer ${token}`;
};

const clearAuthHeader = () => {
    axios.defaults.headers.common.Authorization = "";
};

export const register = createAsyncThunk<
    AuthRes,
    RegisterCredentials,
    { rejectValue: string }
>("auth/register", async (creadentials, thunkAPI) => {
    try {
        const res = await axios.post<AuthRes>("/users/signup", creadentials);
        setAuthHeader(res.data.token);
        return res.data;
    } catch (error) {
        return thunkAPI.rejectWithValue((error as Error).message);
    }
});

export const login = createAsyncThunk<
    AuthRes,
    LoginCredentials,
    { rejectValue: string }
>("auth/login", async (creadentials, thunkAPI) => {
    try {
        const res = await axios.post<AuthRes>("/users/login", creadentials);
        setAuthHeader(res.data.token);
        return res.data;
    } catch (error) {
        return thunkAPI.rejectWithValue((error as Error).message);
    }
});

export const logout = createAsyncThunk<void, void, { rejectValue: string }>(
    "auth/logout",
    async (_, thunkAPI) => {
        try {
            await axios.post("/users/logout");
            clearAuthHeader();
        } catch (error) {
            return thunkAPI.rejectWithValue((error as Error).message);
        }
    },
);

export const refresh = createAsyncThunk<
    User,
    void,
    { state: RootState; rejectValue: string }
>("auth/refresh", async (_, thunkAPI) => {
    const state = thunkAPI.getState();
    const persistedToken = state.auth.token;
    if (persistedToken === null) {
        return thunkAPI.rejectWithValue("Unable to fetch user");
    }
    try {
        setAuthHeader(persistedToken);
        const res = await axios.get<User>("/users/current");
        return res.data;
    } catch (error) {
        return thunkAPI.rejectWithValue((error as Error).message);
    }
});
