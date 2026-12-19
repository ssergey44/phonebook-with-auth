import type { RootState } from "../store";

export const selectIsLoggedIn = (state: RootState) => state.auth.isLoggedIn;

export const selectUser = (state: RootState) => state.auth.user;

export const selectIsRefreshing = (state: RootState) =>
    state.auth.requests.refresh.status === "loading";

export const selectAuthRequest =
    (request: keyof RootState["auth"]["requests"]) =>
    (state: RootState) => state.auth.requests[request];
