import type { CSSProperties, ReactNode } from "react";
import s from "./button.module.css";

interface ButtonProps {
    children: ReactNode;
    type?: "primary" | "secondary";
    style?: CSSProperties;
    onClick?: () => void;
    disabled?: boolean;
}

function Button({ children, type = "primary", style, onClick, disabled }: ButtonProps) {
    return (
        <button
            className={`${s.button} ${s[type]}`}
            style={style}
            onClick={onClick}
            disabled={disabled}
        >
            {children}
        </button>
    );
}

export default Button;
