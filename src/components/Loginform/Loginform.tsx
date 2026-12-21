import { useDispatch, useSelector } from "react-redux";
import { useLayoutEffect, useRef } from "react";
import { login } from "../../store/auth/operations";
import { clearAuthRequest } from "../../store/auth/slice";
import { selectAuthRequest } from "../../store/auth/selectors";
import Input from "../../shared/Input/Input";
import Button from "../../shared/button/Button";
import AuthRequestStatus from "../AuthRequestStatus/AuthRequestStatus";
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
    const request = useSelector(selectAuthRequest("login"));
    const isLoading = request.status === "loading";
    const requestStatusOnMount = useRef(request.status);

    useLayoutEffect(() => {
        if (
            requestStatusOnMount.current === "succeeded" ||
            requestStatusOnMount.current === "failed"
        ) {
            dispatch(clearAuthRequest("login"));
        }
    }, [dispatch]);

    const handleSumbit = (e: SubmitEvent<HTMLFormElement>) => {
        e.preventDefault();
        if (isLoading) return;
        const form = e.target as LoginformElement;
        dispatch(
            login({
                email: form.elements.email.value,
                password: form.elements.password.value,
            }),
        );
    };

    return (
        <form onSubmit={handleSumbit} className={s.form} aria-busy={isLoading}>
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
            <AuthRequestStatus
                request={request}
                loadingMessage="Signing in..."
                successMessage="Signed in successfully."
            />
            <Button disabled={isLoading} style={{ marginTop: "24px" }}>
                {isLoading ? "Signing in..." : "Log In"}
            </Button>
        </form>
    );
}

export default Loginform;
