import axios from "axios";

export interface Contact {
    id: string;
    name: string;
    number: string;
}

export type NewContact = Omit<Contact, "id">;

const phonebookApi = axios.create({
    baseURL: "https://696fca0ea06046ce6187dda9.mockapi.io",
});

export const getContacts = async (): Promise<Contact[]> => {
    const res = await phonebookApi.get<Contact[]>("/contacts");
    return res.data;
};

export const addContact = async (contact: NewContact): Promise<Contact> => {
    const res = await phonebookApi.post<Contact>("/contacts", contact);
    return res.data;
};

export const deleteContact = async (id: string): Promise<string> => {
    await phonebookApi.delete(`/contacts/${id}`);
    return id;
};
