import { useEffect } from "react";
import PhonebookForm from "./PhonebookForm/PhonebookForm";
import PhonebookList from "./PhonebookList/PhonebookList";
import Filter from "./Filter/Filter";
import Modal from "../Modal/Modal";
import ModalContent from "../ModalContent/ModalContent";
import { useDispatch, useSelector } from "react-redux";
import { toggleModal } from "../../store/modal/modalSlice";
import { fetchContacts } from "../../store/phonebook/thunk";
import Button from "../../shared/button/Button";
import type { AppDispatch, RootState } from "../../store/store";

function Phonebook() {
    const dispatch = useDispatch<AppDispatch>();
    const showModal = useSelector((store: RootState) => store.modal.showModal);

    useEffect(() => {
        dispatch(fetchContacts());
    }, [dispatch]);

    return (
        <div className="wrapper">
            <Filter />
            <Button onClick={() => dispatch(toggleModal())}>Add Contact</Button>
            {showModal && (
                <Modal>
                    <ModalContent>
                        <PhonebookForm />
                    </ModalContent>
                </Modal>
            )}
            <PhonebookList />
        </div>
    );
}

export default Phonebook;
