import { combineReducers } from "@reduxjs/toolkit";
import { feedbackReducer } from "./feedback/feedbackSlice";
import { phonebookReducer } from "./phonebook/phonebookSlice";
import { modalReducer } from "./modal/modalSlice";
import { persistedAuthReducer } from "./authPersist";

export const rootReducer = combineReducers({
    feedback: feedbackReducer,
    phonebook: phonebookReducer,
    modal: modalReducer,
    auth: persistedAuthReducer,
});
