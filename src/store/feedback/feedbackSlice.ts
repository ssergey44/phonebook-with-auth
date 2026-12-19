import { createSlice } from "@reduxjs/toolkit";

export interface FeedbackState {
    good: number;
    neutral: number;
    bad: number;
}

const initialState: FeedbackState = {
    good: 0,
    neutral: 0,
    bad: 0,
};

export const feedbackSlice = createSlice({
    name: "feedback",
    initialState,
    reducers: {
        increamentGood: (state) => {
            state.good = state.good + 1;
        },
        increamentNeutral: (state) => {
            state.neutral = state.neutral + 1;
        },
        increamentBad: (state) => {
            state.bad = state.bad + 1;
        },
    },
});

export const { increamentGood, increamentNeutral, increamentBad } =
    feedbackSlice.actions;

export const feedbackReducer = feedbackSlice.reducer;
