import Registerform from "../../components/Registerform/Registerform";
import picturesrc from "../../assets/bgimage.png";
import s from "./register.module.css";

function Register() {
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
                    <Registerform />
                </div>
            </div>
        </section>
    );
}

export default Register;
