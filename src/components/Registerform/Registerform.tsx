import { useDispatch, useSelector } from "react-redux";
import { useLayoutEffect, useRef } from "react";
import { register } from "../../store/auth/operations";
import { clearAuthRequest } from "../../store/auth/slice";
import { selectAuthRequest } from "../../store/auth/selectors";
import Input from "../../shared/Input/Input";
import Button from "../../shared/button/Button";
import AuthRequestStatus from "../AuthRequestStatus/AuthRequestStatus";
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
    const request = useSelector(selectAuthRequest("register"));
    const isLoading = request.status === "loading";
    const requestStatusOnMount = useRef(request.status);

    useLayoutEffect(() => {
        if (
            requestStatusOnMount.current === "succeeded" ||
            requestStatusOnMount.current === "failed"
        ) {
            dispatch(clearAuthRequest("register"));
        }
    }, [dispatch]);

    const handleSumbit = (e: SubmitEvent<HTMLFormElement>) => {
        e.preventDefault();
        if (isLoading) return;
        const form = e.target as RegisterformElement;
        dispatch(
            register({
                name: form.elements.username.value,
                email: form.elements.email.value,
                password: form.elements.password.value,
            }),
        );
    };

    return (
        <form onSubmit={handleSumbit} className={s.form} aria-busy={isLoading}>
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
            <AuthRequestStatus
                request={request}
                loadingMessage="Creating your account..."
                successMessage="Account created successfully."
            />
            <Button disabled={isLoading}>
                {isLoading ? "Creating account..." : "Register"}
            </Button>
        </form>
    );
}

export default Registerform;
