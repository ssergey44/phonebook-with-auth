import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import { login, logout, refresh, register, type User } from "./operations";

export type RequestStatus = "idle" | "loading" | "succeeded" | "failed";

export interface AuthRequestState {
    status: RequestStatus;
    error: string | null;
}

interface AuthState {
    user: User;
    token: string | null;
    isLoggedIn: boolean;
    requests: {
        login: AuthRequestState;
        register: AuthRequestState;
        logout: AuthRequestState;
        refresh: AuthRequestState;
    };
}

export type AuthRequestName = keyof AuthState["requests"];

const createRequestState = (): AuthRequestState => ({
    status: "idle",
    error: null,
});

const initialState: AuthState = {
    user: { name: null, email: null },
    token: null,
    isLoggedIn: false,
    requests: {
        login: createRequestState(),
        register: createRequestState(),
        logout: createRequestState(),
        refresh: createRequestState(),
    },
};

const clearSession = (state: AuthState) => {
    state.token = null;
    state.user = { name: null, email: null };
    state.isLoggedIn = false;
};

export const authSlice = createSlice({
    name: "auth",
    initialState,
    reducers: {
        clearAuthRequest: (state, action: PayloadAction<AuthRequestName>) => {
            state.requests[action.payload] = createRequestState();
        },
    },
    extraReducers: (builder) => {
        builder
            .addCase(register.pending, (state) => {
                state.requests.register.status = "loading";
                state.requests.register.error = null;
                state.requests.logout = createRequestState();
            })
            .addCase(register.fulfilled, (state, action) => {
                state.requests.register.status = "succeeded";
                state.requests.register.error = null;
                state.token = action.payload.token;
                state.user = action.payload.user;
                state.isLoggedIn = true;
            })
            .addCase(register.rejected, (state, action) => {
                state.requests.register.status = "failed";
                state.requests.register.error = action.payload ?? action.error.message ?? "Registration failed.";
            })
            .addCase(login.pending, (state) => {
                state.requests.login.status = "loading";
                state.requests.login.error = null;
                state.requests.logout = createRequestState();
            })
            .addCase(login.fulfilled, (state, action) => {
                state.requests.login.status = "succeeded";
                state.requests.login.error = null;
                state.token = action.payload.token;
                state.user = action.payload.user;
                state.isLoggedIn = true;
            })
            .addCase(login.rejected, (state, action) => {
                state.requests.login.status = "failed";
                state.requests.login.error = action.payload ?? action.error.message ?? "Login failed.";
            })
            .addCase(logout.pending, (state) => {
                state.requests.logout.status = "loading";
                state.requests.logout.error = null;
            })
            .addCase(logout.fulfilled, (state) => {
                state.requests.logout.status = "succeeded";
                state.requests.logout.error = null;
                clearSession(state);
            })
            .addCase(logout.rejected, (state, action) => {
                state.requests.logout.status = "failed";
                state.requests.logout.error = action.payload ?? action.error.message ?? "Logout failed.";
                // The server request can fail while the user still expects to leave this device.
                clearSession(state);
            })
            .addCase(refresh.pending, (state) => {
                state.requests.refresh.status = "loading";
                state.requests.refresh.error = null;
            })
            .addCase(refresh.fulfilled, (state, action) => {
                state.requests.refresh.status = "succeeded";
                state.requests.refresh.error = null;
                state.isLoggedIn = true;
                state.user = action.payload;
            })
            .addCase(refresh.rejected, (state, action) => {
                state.requests.refresh.status = "failed";
                state.requests.refresh.error = action.payload ?? action.error.message ?? "Session refresh failed.";
                clearSession(state);
            });
    },
});

export const { clearAuthRequest } = authSlice.actions;
export const authReducer = authSlice.reducer;
