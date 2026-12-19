import { useDispatch, useSelector } from "react-redux";
import { type AppDispatch, type RootState } from "../../../store/store";
import { deleteContacts } from "../../../store/phonebook/thunk";
import Button from "../../../shared/button/Button";

function PhonebookList() {
    const contacts = useSelector(
        (store: RootState) => store.phonebook.contacts.items,
    );
    const filterValue = useSelector(
        (store: RootState) => store.phonebook.filter,
    );
    const filteredContacts = contacts.filter((item) =>
        item.name.toUpperCase().includes(filterValue.toUpperCase()),
    );
    const dispatch = useDispatch<AppDispatch>();

    return (
        <ul className="list">
            {filteredContacts.map((item) => (
                <li className="list__item">
                    name: {item.name}
                    number: {item.number}
                    <Button
                        onClick={() => dispatch(deleteContacts(item.id))}
                        style={{
                            maxWidth: "max-content",
                            backgroundColor: " #D5393C",
                            padding: "8px 16px",
                        }}
                    >
                        Delete
                    </Button>
                </li>
            ))}
        </ul>
    );
}

export default PhonebookList;
