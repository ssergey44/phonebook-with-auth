import { NavLink } from "react-router-dom";
import s from "./authnav.module.css";
import Button from "../../shared/button/Button";

function Authnav() {
    return (
        <nav className={s.nav}>
            <NavLink className={s.nav_login} to="/login">
                <Button type={"secondary"}>Log In</Button>
            </NavLink>
            <NavLink className={s.nav_reg} to="/register">
                <Button type={"primary"}>Register</Button>
            </NavLink>
        </nav>
    );
}

export default Authnav;
