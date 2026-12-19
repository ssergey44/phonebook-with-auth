import { useEffect, type MouseEvent, type ReactNode } from "react";
import s from "./modal.module.css";
import { useDispatch } from "react-redux";
import { toggleModal } from "../../store/modal/modalSlice";

interface ModalProps {
    children: ReactNode;
}

function Modal({ children }: ModalProps) {
    const dispatch = useDispatch();

    const handleKeyDown = (e: KeyboardEvent) => {
        if (e.key === "Escape") {
            dispatch(toggleModal());
        }
    };

    useEffect(() => {
        window.addEventListener("keydown", handleKeyDown);
        return () => {
            window.removeEventListener("keydown", handleKeyDown);
        };
    }, []);

    const onToggleModal = (e: MouseEvent<HTMLDivElement>) => {
        if (e.target === e.currentTarget) {
            dispatch(toggleModal());
        }
    };

    return (
        <div className={s.backdrop} onClick={onToggleModal}>
            <div className={s.modal}>{children}</div>
        </div>
    );
}

export default Modal;
