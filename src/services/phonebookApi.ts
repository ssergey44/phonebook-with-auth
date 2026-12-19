import axios from "axios";

export interface Contact {
    id: string;
    name: string;
    number: string;
}

export type NewContact = Omit<Contact, "id">;

axios.defaults.baseURL = "https://696fca0ea06046ce6187dda9.mockapi.io";

export const getContacts = async (): Promise<Contact[]> => {
    const res = await axios.get<Promise<Contact[]>>("/contacts");
    return res.data;
};

export const addContact = async (contact: NewContact): Promise<Contact> => {
    const res = await axios.post<Promise<Contact>>("/contacts", contact);
    return res.data;
};

export const deleteContact = async (id: string): Promise<string> => {
    await axios.delete(`/contacts/${id}`);
    return id;
};
