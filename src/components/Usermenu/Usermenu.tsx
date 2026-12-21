import { useDispatch, useSelector } from "react-redux";
import { useAuth } from "../../hooks/useAuth";
import { logout } from "../../store/auth/operations";
import { selectAuthRequest } from "../../store/auth/selectors";
import Button from "../../shared/button/Button";
import s from "./usermenu.module.css";
import type { AppDispatch } from "../../store/store";

function Usermenu() {
    const { user } = useAuth();
    const dispatch = useDispatch<AppDispatch>();
    const logoutRequest = useSelector(selectAuthRequest("logout"));
    const isLoggingOut = logoutRequest.status === "loading";

    return (
        <div className={s.conteiner}>
            <p className={s.text}>
                Welcome, <b>{user?.name}!</b>
            </p>
            <Button
                style={{
                    maxWidth: "max-content",
                }}
                disabled={isLoggingOut}
                onClick={() => dispatch(logout())}
            >
                {isLoggingOut ? "Logging out..." : "Log Out"}
            </Button>
        </div>
    );
}

export default Usermenu;
