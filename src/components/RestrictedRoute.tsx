import { Navigate } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";
import type { ReactElement } from "react";

interface RestirctedRouteProps {
    component: ReactElement;
    redirectTo?: string;
}

export const RestrictedRoute = ({
    component: Component,
    redirectTo = "/",
}: RestirctedRouteProps) => {
    const { isLoggedIn } = useAuth();
    return isLoggedIn ? <Navigate to={redirectTo} /> : Component;
};
