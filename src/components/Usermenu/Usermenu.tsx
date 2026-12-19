import { useDispatch } from "react-redux";
import { useAuth } from "../../hooks/useAuth";
import { logout } from "../../store/auth/operations";
import Button from "../../shared/button/Button";
import s from "./usermenu.module.css";
import type { AppDispatch } from "../../store/store";

function Usermenu() {
    const { user } = useAuth();
    const dispatch = useDispatch<AppDispatch>();

    return (
        <div className={s.conteiner}>
            <p className={s.text}>
                Welcome, <b>{user?.name}!</b>
            </p>
            <Button
                style={{
                    maxWidth: "max-content",
                }}
                onClick={() => dispatch(logout())}
            >
                Log Out
            </Button>
        </div>
    );
}

export default Usermenu;
