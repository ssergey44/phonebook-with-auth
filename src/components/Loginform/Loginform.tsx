import { useDispatch } from "react-redux";
import { login } from "../../store/auth/operations";
import Input from "../../shared/Input/Input";
import Button from "../../shared/button/Button";
import s from "./loginform.module.css";
import type { AppDispatch } from "../../store/store";
import type { SubmitEvent } from "react";

interface LoginformElements extends HTMLFormControlsCollection {
    email: HTMLInputElement;
    password: HTMLInputElement;
}

interface LoginformElement extends HTMLFormElement {
    readonly elements: LoginformElements;
}

function Loginform() {
    const dispatch = useDispatch<AppDispatch>();
    const handleSumbit = (e: SubmitEvent<HTMLFormElement>) => {
        e.preventDefault();
        const form = e.target as LoginformElement;
        dispatch(
            login({
                email: form.elements.email.value,
                password: form.elements.password.value,
            }),
        );
    };

    return (
        <form onSubmit={handleSumbit} action="" className={s.form}>
            <h2 className={s.title}>Log in</h2>
            <p className={s.text}>Enter your email address and password</p>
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
            <Button style={{ marginTop: "24px" }}>Log In</Button>
        </form>
    );
}

export default Loginform;
