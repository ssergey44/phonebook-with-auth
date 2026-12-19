import Loginform from "../../components/Loginform/Loginform";
import picturesrc from "../../assets/bgimage.png";
import s from "./login.module.css";

function Login() {
    return (
        <section className={s.section}>
            <div className={s.conteiner}>
                <div
                    className={s.content}
                    style={{
                        background: `url(${picturesrc}) no-repeat center / cover`,
                    }}
                ></div>
                <div className={s.form_wrapper}>
                    <Loginform />
                </div>
            </div>
        </section>
    );
}

export default Login;
