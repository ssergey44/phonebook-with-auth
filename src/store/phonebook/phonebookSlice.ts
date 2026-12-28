import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import { addContacts, deleteContacts, fetchContacts } from "./thunk";
import type { Contact } from "../../services/phonebookApi";

export type PhonebookRequestStatus = "idle" | "loading" | "succeeded" | "failed";

export interface PhonebookRequestState {
    status: PhonebookRequestStatus;
    error: string | null;
}

export interface PhonebookState {
    contacts: { items: Contact[] };
    filter: string;
    requests: {
        fetch: PhonebookRequestState;
        add: PhonebookRequestState;
        delete: PhonebookRequestState & {
            deletingId: string | null;
            failedId: string | null;
        };
    };
}

const createRequestState = (): PhonebookRequestState => ({
    status: "idle",
    error: null,
});

const initialState: PhonebookState = {
    contacts: { items: [] },
    filter: "",
    requests: {
        fetch: createRequestState(),
        add: createRequestState(),
        delete: { ...createRequestState(), deletingId: null, failedId: null },
    },
};

export const phonebookSlice = createSlice({
    name: "phonebook",
    initialState,
    reducers: {
        setFilter: (state, action: PayloadAction<string>) => {
            state.filter = action.payload;
        },
    },
    extraReducers: (builder) => {
        builder
            .addCase(fetchContacts.pending, (state) => {
                state.requests.fetch.status = "loading";
                state.requests.fetch.error = null;
            })
            .addCase(fetchContacts.fulfilled, (state, action) => {
                state.requests.fetch.status = "succeeded";
                state.requests.fetch.error = null;
                state.contacts.items = action.payload;
            })
            .addCase(fetchContacts.rejected, (state, action) => {
                state.requests.fetch.status = "failed";
                state.requests.fetch.error =
                    action.payload ??
                    action.error.message ??
                    "Could not load contacts.";
            })
            .addCase(addContacts.pending, (state) => {
                state.requests.add.status = "loading";
                state.requests.add.error = null;
            })
            .addCase(addContacts.fulfilled, (state, action) => {
                state.requests.add.status = "succeeded";
                state.requests.add.error = null;
                state.contacts.items.push(action.payload);
            })
            .addCase(addContacts.rejected, (state, action) => {
                state.requests.add.status = "failed";
                state.requests.add.error =
                    action.payload ??
                    action.error.message ??
                    "Could not add contact.";
            })
            .addCase(deleteContacts.pending, (state, action) => {
                state.requests.delete.status = "loading";
                state.requests.delete.error = null;
                state.requests.delete.deletingId = action.meta.arg;
                state.requests.delete.failedId = null;
            })
            .addCase(deleteContacts.fulfilled, (state, action) => {
                state.requests.delete.status = "succeeded";
                state.requests.delete.error = null;
                state.requests.delete.deletingId = null;
                state.requests.delete.failedId = null;
                state.contacts.items = state.contacts.items.filter(
                    (contact) => contact.id !== action.payload,
                );
            })
            .addCase(deleteContacts.rejected, (state, action) => {
                state.requests.delete.status = "failed";
                state.requests.delete.error =
                    action.payload ??
                    action.error.message ??
                    "Could not delete contact.";
                state.requests.delete.deletingId = null;
                state.requests.delete.failedId = action.meta.arg;
            });
    },
});

export const { setFilter } = phonebookSlice.actions;

export const phonebookReducer = phonebookSlice.reducer;
