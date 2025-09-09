import  { useState } from 'react';
import ContactForm from './components/ContactForm';
import ContactList from './components/ContactList';
import Pagination from './components/Pagination';
import {type Contact } from './Contact';
import "./App.css";

function App() {
  const [contacts, setContacts] = useState<Contact[]>([]);
  const [currentPage, setCurrentPage] = useState(1);
  const contactsPerPage = 5;

  function handleAdd(contact: Contact) {
    setContacts([...contacts, contact]);
  }

  function handleDelete(id: number) {
    setContacts(contacts.filter((c) => c.id !== id));
  }

  function handleEdit(contact: Contact) {
    alert(`Sửa liên hệ: ${contact.name}`);
  }

  const indexOfLast = currentPage * contactsPerPage;
  const indexOfFirst = indexOfLast - contactsPerPage;
  const currentContacts = contacts.slice(indexOfFirst, indexOfLast);
  const totalPages = Math.ceil(contacts.length / contactsPerPage);

  return (
    <div className="container">
      <h1 >Quản Lý Liên Hệ</h1>
      <ContactForm onAdd={handleAdd} />
      <ContactList
        contacts={currentContacts}
        onEdit={handleEdit}
        onDelete={handleDelete}
      />
      <Pagination
        currentPage={currentPage}
        totalPages={totalPages}
        onPageChange={setCurrentPage}
      />
    </div>
  );
}

export default App;