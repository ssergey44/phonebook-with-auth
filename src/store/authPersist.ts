import { persistReducer } from "redux-persist";
import storage from "redux-persist/es/storage";
import { authReducer } from "./auth/slice";

const authPersistConfig = {
    key: "auth",
    storage,
    whitelist: ["token"],
};

export const persistedAuthReducer = persistReducer(
    authPersistConfig,
    authReducer,
);
