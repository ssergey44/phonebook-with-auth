import { createSlice } from "@reduxjs/toolkit";
import { login, logout, refresh, register, type User } from "./operations";

interface AuthState {
    user: User;
    token: string | null;
    isLoggedIn: boolean;
    isRefreshing: boolean;
}

const initialState: AuthState = {
    user: { name: null, email: null },
    token: null,
    isLoggedIn: false,
    isRefreshing: false,
};

export const authSlice = createSlice({
    name: "auth",
    initialState,
    reducers: {},
    extraReducers: (builder) => {
        builder
            .addCase(register.fulfilled, (state, action) => {
                state.token = action.payload.token;
                state.user = action.payload.user;
                state.isLoggedIn = true;
            })
            .addCase(login.fulfilled, (state, action) => {
                state.token = action.payload.token;
                state.user = action.payload.user;
                state.isLoggedIn = true;
            })
            .addCase(logout.fulfilled, (state) => {
                state.token = null;
                state.user = { name: null, email: null };
                state.isLoggedIn = false;
            })
            .addCase(refresh.pending, (state) => {
                state.isRefreshing = true;
            })
            .addCase(refresh.fulfilled, (state, action) => {
                state.isRefreshing = false;
                state.isLoggedIn = true;
                state.user = action.payload;
            })
            .addCase(refresh.rejected, (state) => {
                state.isRefreshing = false;
            });
    },
});

export const authReducer = authSlice.reducer;
