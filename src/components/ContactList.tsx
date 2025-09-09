import { type Contact } from '../Contact';
import ContactItem from './ContactItem';
import { FaList } from 'react-icons/fa';
interface Props {
  contacts: Contact[];
  onEdit: (contact: Contact) => void;
  onDelete: (id: number) => void;
}

function ContactList({ contacts, onEdit, onDelete }: Props) {
  return (
    <table className='form-table'>
      <thead>
        <h2 className='title-form'><FaList  size={23}/> Danh sách liên hệ</h2>
        <tr>
          <th>Tên liên hệ</th>
          <th>Số điện thoại</th>
          <th>Hành động</th>
        </tr>
      </thead>
      <tbody>
        {contacts.map((contact) => (
          <ContactItem
            key={contact.id}
            contact={contact}
            onEdit={onEdit}
            onDelete={onDelete}
          />
        ))}
      </tbody>
    </table>
  );
}

export default ContactList;