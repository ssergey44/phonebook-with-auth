import { createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";
import {
    addContact,
    deleteContact,
    getContacts,
    type Contact,
    type NewContact,
} from "../../services/phonebookApi";

const getErrorMessage = (error: unknown, fallback: string): string => {
    if (axios.isAxiosError<{ message?: string } | string>(error)) {
        const responseData = error.response?.data;
        if (typeof responseData === "string" && responseData.trim()) {
            return responseData;
        }
        if (
            responseData &&
            typeof responseData === "object" &&
            typeof responseData.message === "string"
        ) {
            return responseData.message;
        }
        return error.message || fallback;
    }

    return error instanceof Error ? error.message : fallback;
};

export const fetchContacts = createAsyncThunk<
    Contact[],
    void,
    { rejectValue: string }
>("contacts/fetchAll", async (_, thunkAPI) => {
    try {
        return await getContacts();
    } catch (error) {
        return thunkAPI.rejectWithValue(
            getErrorMessage(error, "Could not load contacts."),
        );
    }
});

export const addContacts = createAsyncThunk<
    Contact,
    NewContact,
    { rejectValue: string }
>(
    "contacts/addContact",
    async (contact, thunkAPI) => {
        try {
            return await addContact(contact);
        } catch (error) {
            return thunkAPI.rejectWithValue(
                getErrorMessage(error, "Could not add contact."),
            );
        }
    },
);

export const deleteContacts = createAsyncThunk<
    string,
    string,
    { rejectValue: string }
>(
    "contacts/deleteContact",
    async (id, thunkAPI) => {
        try {
            return await deleteContact(id);
        } catch (error) {
            return thunkAPI.rejectWithValue(
                getErrorMessage(error, "Could not delete contact."),
            );
        }
    },
);
