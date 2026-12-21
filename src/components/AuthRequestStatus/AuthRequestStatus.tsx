import type { AuthRequestState } from "../../store/auth/slice";
import s from "./authRequestStatus.module.css";

interface AuthRequestStatusProps {
    request: AuthRequestState;
    successMessage: string;
    loadingMessage: string;
}

function AuthRequestStatus({
    request,
    successMessage,
    loadingMessage,
}: AuthRequestStatusProps) {
    if (request.status === "idle") return null;

    const isError = request.status === "failed";
    let message: string;

    switch (request.status) {
        case "loading":
            message = loadingMessage;
            break;
        case "failed":
            message = request.error ?? "Something went wrong. Please try again.";
            break;
        case "succeeded":
            message = successMessage;
            break;
    }

    return (
        <p
            className={`${s.message} ${isError ? s.error : s.success}`}
            role={isError ? "alert" : "status"}
            aria-live={isError ? "assertive" : "polite"}
        >
            {message}
        </p>
    );
}

export default AuthRequestStatus;
