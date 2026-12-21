import { Link } from "react-router-dom";
import { useSelector } from "react-redux";
import { useAuth } from "../../hooks/useAuth";
import { selectAuthRequest } from "../../store/auth/selectors";
import Authnav from "../Authnav/Authnav";
import Navigation from "../Navigation/Navigation";
import Usermenu from "../Usermenu/Usermenu";
import AuthRequestStatus from "../AuthRequestStatus/AuthRequestStatus";
import s from "./header.module.css";
import image from "../../assets/Form UI - Horizontal.svg";

function Header() {
    const { isLoggedIn } = useAuth();
    const logoutRequest = useSelector(selectAuthRequest("logout"));

    return (
        <header className={s.header}>
            <div className={s.conteiner}>
                <Link to="/" className={s.link}>
                    <img src={image} alt="" className={s.link_image} />
                    <p className={s.link_text}>Logo</p>
                </Link>
                <Navigation />
                {isLoggedIn ? <Usermenu /> : <Authnav />}
            </div>
            <AuthRequestStatus
                request={logoutRequest}
                loadingMessage="Logging out..."
                successMessage="Logged out successfully."
            />
        </header>
    );
}

export default Header;
