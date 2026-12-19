import { NavLink } from "react-router-dom";
import { useAuth } from "../../hooks/useAuth";
import s from "./navigation.module.css";

function Navigation() {
    const { isLoggedIn } = useAuth();

    return (
        <nav className={s.nav}>
            <NavLink className={s.nav_link} to="/">
                Home
            </NavLink>

            {isLoggedIn && (
                <NavLink className={s.nav_link} to="/feedback">
                    Feedback
                </NavLink>
            )}
            {isLoggedIn && (
                <NavLink className={s.nav_link} to="/phonebook">
                    Phonebook
                </NavLink>
            )}
        </nav>
    );
}

export default Navigation;
