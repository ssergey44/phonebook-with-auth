import { useDispatch } from "react-redux";
import s from "./modalContent.module.css";
import { toggleModal } from "../../store/modal/modalSlice";
import type { ReactNode } from "react";

interface ModalContentProps {
    children: ReactNode;
}

function ModalContent({ children }: ModalContentProps) {
    const dispatch = useDispatch();

    return (
        <div className={s.modal_content}>
            <div className={s.top_section}>
                <h2 className={s.modal_title}>Enter your contact</h2>
                <button
                    className={s.hide_modal}
                    onClick={() => dispatch(toggleModal())}
                >
                    <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="17"
                        height="16"
                        viewBox="0 0 17 16"
                        fill="none"
                    >
                        <path
                            d="M5.52426 4.17574C5.28995 3.94142 4.91005 3.94142 4.67574 4.17574C4.44142 4.41005 4.44142 4.78995 4.67574 5.02426L7.65147 8L4.67574 10.9757C4.44142 11.2101 4.44142 11.59 4.67574 11.8243C4.91005 12.0586 5.28995 12.0586 5.52426 11.8243L8.5 8.84853L11.4757 11.8243C11.7101 12.0586 12.09 12.0586 12.3243 11.8243C12.5586 11.59 12.5586 11.2101 12.3243 10.9757L9.34853 8L12.3243 5.02426C12.5586 4.78995 12.5586 4.41005 12.3243 4.17574C12.09 3.94142 11.7101 3.94142 11.4757 4.17574L8.5 7.15147L5.52426 4.17574Z"
                            fill="#626262"
                        />
                    </svg>
                </button>
            </div>
            <div className={s.bottom_section}>
                <p className={s.modal_text}>
                    Add your contacts name and number
                </p>
                {children}
            </div>
        </div>
    );
}

export default ModalContent;
