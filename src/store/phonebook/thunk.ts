import { createAsyncThunk } from "@reduxjs/toolkit";
import {
    addContact,
    deleteContact,
    getContacts,
    type NewContact,
} from "../../services/phonebookApi";

export const fetchContacts = createAsyncThunk("contacts/fetchAll", async () => {
    return getContacts();
});

export const addContacts = createAsyncThunk(
    "contacts/addContact",
    async (contact: NewContact) => {
        return addContact(contact);
    },
);

export const deleteContacts = createAsyncThunk(
    "contacts/deleteContact",
    async (id: string) => {
        return deleteContact(id);
    },
);
