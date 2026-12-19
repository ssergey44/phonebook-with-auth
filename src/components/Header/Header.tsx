import { Link } from "react-router-dom";
import { useAuth } from "../../hooks/useAuth";
import Authnav from "../Authnav/Authnav";
import Navigation from "../Navigation/Navigation";
import Usermenu from "../Usermenu/Usermenu";
import s from "./header.module.css";
import image from "../../assets/Form UI - Horizontal.svg";

function Header() {
    const { isLoggedIn } = useAuth();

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
        </header>
    );
}

export default Header;
