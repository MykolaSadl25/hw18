import { useState,useEffect, useContext } from "react";
import ContactList from "./components/ContactList/ContactList";
import { ContactsProvider } from "./context/ContactsContext";
import { ContactsContext } from "./context/ContactsContext";
import Form from "./components/Form/Form";
import "./App.css";

function App() {
  const {contacts,setContacts,filter,setFilter}=useContext(ContactsContext)
  
  const [number, setNumber] = useState("");
  const [name, setName] = useState("");

 useEffect(() => {
  localStorage.setItem("information", JSON.stringify(contacts));
}, [contacts]);

  const handleSubmit = (evt) => {
    evt.preventDefault();
    const data = {
      id: String(Date.now()),
      name:name,
      number:number,
    };
    setContacts(prev=>[...prev,data])
    setName("")
    setNumber("")
  };

  const handleInput = (evt) => {
    const { name, value } = evt.target;
    if(name==="name"){
      setName(value)
    }
    else if(name==="number"){
      setNumber(value)
    }
  };

  const handleFilterInput = (evt) => {
    setFilter(evt.target.value)
  };

  const handleDelete = (id) => {
    setContacts(prev=> prev.filter(user=>user.id !== id))
  };

  const filteredContacts = contacts.filter((user) =>
      user.name.toLowerCase().includes(filter.toLowerCase()),
    );
  return (
    <>
      <ContactsProvider>
        <Form
        name={name}
        number={number}
        onSubmit={handleSubmit}
        onInput={handleInput}
      />

      <ContactList
        data={filteredContacts}
        filter={filter}
        onTyping={handleFilterInput}
        onDel={handleDelete}
      />
      </ContactsProvider>
    </>
  );
}

export default App;
