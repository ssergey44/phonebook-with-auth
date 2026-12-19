import { Navigate } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";
import { type ReactElement } from "react";

interface PrivateRouteProps {
    component: ReactElement
    redirectTo?: string
}

export const PrivateRoute = ({ component: Component, redirectTo = "/" }: PrivateRouteProps) => {
    const { isLoggedIn, isRefreshing } = useAuth();
    return !isLoggedIn && !isRefreshing ? (
        <Navigate to={redirectTo} />
    ) : (
        Component
    );
};
