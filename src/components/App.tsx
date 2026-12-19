import { Route, Routes } from "react-router-dom";
import "./App.css";
import Layout from "./Layout/Layout";
import Home from "../pages/Home/Home";
import Login from "../pages/Login/Login";
import Register from "../pages/Register/Register";
import Feedbackpage from "../pages/Feedbackpage/Feedbackpage";
import Phonebookpage from "../pages/Phonebookpage/Phonebookpage";
import { useDispatch } from "react-redux";
import { useEffect } from "react";
import { refresh } from "../store/auth/operations";
import { RestrictedRoute } from "./RestrictedRoute";
import { PrivateRoute } from "./PrivateRoute";
import type { AppDispatch } from "../store/store";

function App() {
    const dispatch = useDispatch<AppDispatch>();
    useEffect(() => {
        dispatch(refresh());
    }, [dispatch]);

    return (
        <Routes>
            <Route path="/" element={<Layout />}>
                <Route index element={<Home />} />
                <Route
                    path="/login"
                    element={
                        <RestrictedRoute
                            redirectTo="/phonebook"
                            component={<Login />}
                        />
                    }
                />
                <Route
                    path="/register"
                    element={
                        <RestrictedRoute
                            redirectTo="/phonebook"
                            component={<Register />}
                        />
                    }
                />
                <Route
                    path="/feedback"
                    element={
                        <PrivateRoute
                            redirectTo="/login"
                            component={<Feedbackpage />}
                        />
                    }
                />
                <Route
                    path="/phonebook"
                    element={
                        <PrivateRoute
                            redirectTo="/login"
                            component={<Phonebookpage />}
                        />
                    }
                />
            </Route>
        </Routes>
    );
}

export default App;
