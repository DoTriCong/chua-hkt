import React, { useState } from 'react';
import { type Contact } from '../Contact';
import { AiOutlineUserAdd } from 'react-icons/ai';
interface Props {
  onAdd: (contact: Contact) => void;
}

function ContactForm({ onAdd }: Props) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (name && phone) {
      const newContact: Contact = {
        id: Date.now(),
        name,
        phone,
      };
      onAdd(newContact);
      setName('');
      setPhone('');
    }
  }

  return (
    <div className='form-header'>
      <h2 className="form-title" ><AiOutlineUserAdd size={36}  />Thêm liên hệ mới</h2>
    <form onSubmit={handleSubmit}>  
      <input
        type="text"
        placeholder="Tên liên hệ"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <input
        type="text"
        placeholder="Số điện thoại"
        value={phone}
        onChange={(e) => setPhone(e.target.value)}
      />
      <button type="submit">Thêm</button>
    </form>
     </div>
  );
}

export default ContactForm;