import { useState, type SubmitEvent } from "react";
import s from "../phonebook.module.css";
import { useDispatch, useSelector } from "react-redux";
import { toggleModal } from "../../../store/modal/modalSlice";
import { addContacts } from "../../../store/phonebook/thunk";
import Input from "../../../shared/Input/Input";
import Button from "../../../shared/button/Button";
import type { AppDispatch, RootState } from "../../../store/store";

function PhonebookForm() {
    const [name, setName] = useState("");
    const [number, setNumber] = useState("");

    const dispatch = useDispatch<AppDispatch>();
    const request = useSelector((store: RootState) => store.phonebook.requests.add);
    const isLoading = request.status === "loading";

    const handleSumbit = async (e: SubmitEvent<HTMLFormElement>) => {
        e.preventDefault();
        if (isLoading) return;
        const newContact = {
            name,
            number,
        };
        try {
            await dispatch(addContacts(newContact)).unwrap();
            dispatch(toggleModal());
            setName("");
            setNumber("");
        } catch {
            // The rejected request is shown below the form; keep its values for retry.
        }
    };

    return (
        <form onSubmit={handleSumbit} className={s.form} aria-busy={isLoading}>
            <Input
                nameOf="name"
                label="Name"
                placeholder="Enter your name"
                value={name}
                disabled={isLoading}
                onChange={(e) => setName(e.target.value)}
            />
            <Input
                nameOf="number"
                label="Number"
                placeholder="Enter your number"
                value={number}
                disabled={isLoading}
                onChange={(e) => setNumber(e.target.value)}
            />
            {request.error && <p className={s.errorMessage} role="alert">{request.error}</p>}
            <Button disabled={isLoading}>
                {isLoading ? "Adding contact..." : "Add Contact"}
            </Button>
        </form>
    );
}

export default PhonebookForm;
