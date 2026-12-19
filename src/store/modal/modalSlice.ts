import { createSlice } from "@reduxjs/toolkit";

interface ModalState {
    showModal: boolean;
}

const initialState: ModalState = {
    showModal: false,
};

export const modalSlice = createSlice({
    name: "modal",
    initialState,
    reducers: {
        toggleModal: (state) => {
            state.showModal = !state.showModal;
        },
    },
});

export const { toggleModal } = modalSlice.actions;

export const modalReducer = modalSlice.reducer;
