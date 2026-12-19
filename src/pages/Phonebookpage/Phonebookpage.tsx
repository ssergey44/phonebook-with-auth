import Phonebook from "../../components/Phonebook/Phonebook";
import s from "./phonebookpage.module.css";

function Phonebookpage() {
    return (
        <section className={s.section}>
            <div className={s.conteiner}>
                <Phonebook />
            </div>
        </section>
    );
}

export default Phonebookpage;
