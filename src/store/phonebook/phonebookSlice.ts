import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import { addContacts, deleteContacts, fetchContacts } from "./thunk";
import type { Contact } from "../../services/phonebookApi";

export interface PhonebookState {
    contacts: {
        items: Contact[];
        isLoading: boolean;
        error: unknown;
    };
    filter: string;
}

const initialState: PhonebookState = {
    contacts: {
        items: [],
        isLoading: false,
        error: null,
    },
    filter: "",
};

const handlePending = (state: PhonebookState) => {
    state.contacts.isLoading = true;
    state.contacts.error = null;
};

const handleRejected = (
    state: PhonebookState,
    action: PayloadAction<unknown>,
) => {
    state.contacts.isLoading = false;
    state.contacts.error = action.payload;
};

export const phonebookSlice = createSlice({
    name: "phonebook",
    initialState,
    reducers: {
        setFilter: (state: PhonebookState, action: PayloadAction<string>) => {
            state.filter = action.payload;
        },
    },
    extraReducers: (builder) => {
        builder
            .addCase(fetchContacts.pending, handlePending)
            .addCase(fetchContacts.fulfilled, (state, action) => {
                state.contacts.isLoading = false;
                state.contacts.items = action.payload;
                state.contacts.error = null;
            })
            .addCase(fetchContacts.rejected, handleRejected)
            .addCase(addContacts.pending, handlePending)
            .addCase(addContacts.fulfilled, (state, action) => {
                state.contacts.isLoading = false;
                state.contacts.items.push(action.payload);
                state.contacts.error = null;
            })
            .addCase(addContacts.rejected, handleRejected)
            .addCase(deleteContacts.pending, handlePending)
            .addCase(deleteContacts.fulfilled, (state, action) => {
                state.contacts.isLoading = false;
                state.contacts.items = state.contacts.items.filter(
                    (item) => item.id !== action.payload,
                );
                state.contacts.error = null;
            })
            .addCase(deleteContacts.rejected, handleRejected);
    },
});

export const { setFilter } = phonebookSlice.actions;

export const phonebookReducer = phonebookSlice.reducer;
