import type { ChangeEvent } from "react";
import s from "./Input.module.css";

interface InputProps {
    nameOf?: string;
    label: string;
    placeholder?: string;
    onChange?: (e: ChangeEvent<HTMLInputElement>) => void;
    value?: string;
}

function Input({ nameOf, label, placeholder, onChange, value }: InputProps) {
    return (
        <div className={s.input_wrappper}>
            <label htmlFor="" className={s.label}>
                {label}
            </label>
            <input
                onChange={onChange}
                placeholder={placeholder}
                name={nameOf}
                type="text"
                className={s.input}
                value={value}
            />
        </div>
    );
}

export default Input;
