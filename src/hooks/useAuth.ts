import { useSelector } from "react-redux";
import {
    selectIsLoggedIn,
    selectIsRefreshing,
    selectUser,
} from "../store/auth/selectors";

export const useAuth = () => {
    const isLoggedIn = useSelector(selectIsLoggedIn);
    const user = useSelector(selectUser);
    const isRefreshing = useSelector(selectIsRefreshing);

    return { isLoggedIn, user, isRefreshing };
};
