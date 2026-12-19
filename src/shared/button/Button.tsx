import type { CSSProperties, ReactNode } from "react";
import s from "./button.module.css";

interface ButtonProps {
    children: ReactNode;
    type?: "primary" | "secondary";
    style?: CSSProperties;
    onClick?: () => void;
}

function Button({ children, type = "primary", style, onClick }: ButtonProps) {
    console.log(s);

    return (
        <button
            className={`${s.button} ${s[type]}`}
            style={style}
            onClick={onClick}
        >
            {children}
        </button>
    );
}

export default Button;
