import { createContext, useEffect, useState } from "react";

export const ContactsContext = createContext();

export function ContactsProvider({ children }) {
    const [filter, setFilter] = useState("");
  const [contacts, setContacts] = useState(() => {
    const saveContact = localStorage.getItem("information");
    if (saveContact) {
      return JSON.parse(saveContact);
    }
    return [
      { id: "id-1", name: "Rosie Simpson", number: "459-12-56" },
      { id: "id-2", name: "Hermione Kline", number: "443-89-12" },
      { id: "id-3", name: "Eden Clements", number: "645-17-79" },
      { id: "id-4", name: "Annie Copeland", number: "227-91-26" },
    ];
  });

  useEffect(() => {
    localStorage.setItem("information", JSON.stringify(contacts));
  }, [contacts]);

  return (
    <ContactsContext.Provider value={{ contacts, setContacts,filter,setFilter}}>
      {children}
    </ContactsContext.Provider>
  );
}
