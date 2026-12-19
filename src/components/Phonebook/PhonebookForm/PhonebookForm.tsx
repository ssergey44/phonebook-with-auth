import { useState, type SubmitEvent } from "react";
import s from "../phonebook.module.css";
import { useDispatch } from "react-redux";
import { toggleModal } from "../../../store/modal/modalSlice";
import { addContacts } from "../../../store/phonebook/thunk";
import Input from "../../../shared/Input/Input";
import Button from "../../../shared/button/Button";
import type { AppDispatch } from "../../../store/store";

function PhonebookForm() {
    const [name, setName] = useState("");
    const [number, setNumber] = useState("");

    const dispatch = useDispatch<AppDispatch>();

    const handleSumbit = (e: SubmitEvent<HTMLFormElement>) => {
        e.preventDefault();
        const newContact = {
            name,
            number,
        };
        dispatch(addContacts(newContact));
        dispatch(toggleModal());
        setName("");
        setNumber("");
    };

    return (
        <form onSubmit={handleSumbit} action="" className={s.form}>
            <Input
                nameOf="email"
                label="Email"
                placeholder="Enter your email"
                onChange={(e) => setName(e.target.value)}
            />
            <Input
                nameOf="password"
                label="Password"
                placeholder="Enter your password"
                onChange={(e) => setNumber(e.target.value)}
            />
            <Button>Log In</Button>
        </form>
    );
}

export default PhonebookForm;
