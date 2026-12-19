import { useDispatch } from "react-redux";
import { register } from "../../store/auth/operations";
import Input from "../../shared/Input/Input";
import Button from "../../shared/button/Button";
import s from "./registerform.module.css";
import type { AppDispatch } from "../../store/store";
import type { SubmitEvent } from "react";

interface RegisterformElements extends HTMLFormControlsCollection {
    username: HTMLInputElement;
    email: HTMLInputElement;
    password: HTMLInputElement;
}

interface RegisterformElement extends HTMLFormElement {
    readonly elements: RegisterformElements;
}

function Registerform() {
    const dispatch = useDispatch<AppDispatch>();
    const handleSumbit = (e: SubmitEvent<HTMLFormElement>) => {
        const form = e.target as RegisterformElement;
        e.preventDefault();
        dispatch(
            register({
                name: form.elements.username.value,
                email: form.elements.email.value,
                password: form.elements.password.value,
            }),
        );
    };

    return (
        <form onSubmit={handleSumbit} className={s.form}>
            <h2 className={s.title}>Register</h2>
            <p className={s.text}>Enter your email address and password</p>
            <Input
                nameOf="username"
                label="Username"
                placeholder="Enter your username"
            />
            <Input
                nameOf="email"
                label="Email"
                placeholder="Enter your email"
            />
            <Input
                nameOf="password"
                label="Password"
                placeholder="Enter your password"
            />
            <Button>Register</Button>
        </form>
    );
}

export default Registerform;
