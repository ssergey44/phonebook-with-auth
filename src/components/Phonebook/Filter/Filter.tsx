import { useDispatch, useSelector } from "react-redux";
import { setFilter } from "../../../store/phonebook/phonebookSlice";
import Input from "../../../shared/Input/Input";
import type { RootState } from "../../../store/store";

function Filter() {
    const dispatch = useDispatch();

    const filter = useSelector((store: RootState) => store.phonebook.filter);

    return (
        <Input
            onChange={(e) => {
                dispatch(setFilter(e.target.value));
            }}
            label={"Search"}
            placeholder={"Find your contact"}
            value={filter}
        />
    );
}

export default Filter;
