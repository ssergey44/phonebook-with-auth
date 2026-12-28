import { useDispatch, useSelector } from "react-redux";
import { type AppDispatch, type RootState } from "../../../store/store";
import { deleteContacts } from "../../../store/phonebook/thunk";
import Button from "../../../shared/button/Button";
import s from "../phonebook.module.css";

function PhonebookList() {
    const contacts = useSelector(
        (store: RootState) => store.phonebook.contacts.items,
    );
    const filterValue = useSelector(
        (store: RootState) => store.phonebook.filter,
    );
    const { fetch: fetchRequest, delete: deleteRequest } = useSelector(
        (store: RootState) => store.phonebook.requests,
    );
    const filteredContacts = contacts.filter((item) =>
        item.name.toUpperCase().includes(filterValue.toUpperCase()),
    );
    const dispatch = useDispatch<AppDispatch>();

    return (
        <section
            className={s.listSection}
            aria-busy={fetchRequest.status === "loading"}
        >
            {fetchRequest.status === "loading" && (
                <p className={s.statusMessage} role="status">
                    Loading contacts...
                </p>
            )}
            {fetchRequest.status === "failed" && (
                <p className={s.errorMessage} role="alert">
                    {fetchRequest.error ?? "Could not load contacts."}
                </p>
            )}
            {fetchRequest.status !== "loading" &&
                filteredContacts.length === 0 &&
                fetchRequest.status !== "failed" && (
                    <p className={s.statusMessage}>
                        {contacts.length === 0
                            ? "No contacts yet."
                            : "No contacts match your search."}
                    </p>
                )}
            <ul className={s.contactList}>
                {filteredContacts.map((item) => {
                    const isDeleting = deleteRequest.deletingId === item.id;
                    const deleteError =
                        deleteRequest.failedId === item.id
                            ? deleteRequest.error
                            : null;

                    return (
                        <li className={s.contactItem} key={item.id}>
                            <div className={s.contactDetails}>
                                <span><strong>Name:</strong> {item.name}</span>
                                <span><strong>Number:</strong> {item.number}</span>
                            </div>
                            <div className={s.contactActions}>
                                <Button
                                    onClick={() => dispatch(deleteContacts(item.id))}
                                    disabled={deleteRequest.status === "loading"}
                                    style={{
                                        maxWidth: "max-content",
                                        backgroundColor: "#D5393C",
                                        padding: "8px 16px",
                                    }}
                                >
                                    {isDeleting ? "Deleting..." : "Delete"}
                                </Button>
                                {deleteError && (
                                    <p className={s.errorMessage} role="alert">
                                        {deleteError}
                                    </p>
                                )}
                            </div>
                        </li>
                    );
                })}
            </ul>
        </section>
    );
}

export default PhonebookList;
