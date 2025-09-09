import { RiDeleteBin6Line } from 'react-icons/ri';
import { type Contact } from '../Contact';
import { FaRegEdit } from 'react-icons/fa';
interface Props {
  contact: Contact;
  onEdit: (contact: Contact) => void;
  onDelete: (id: number) => void;
}

function ContactItem({ contact, onEdit, onDelete }: Props) {
  return (
    <tr>
      <td>{contact.name}</td>
      <td>{contact.phone}</td>
      <td>
        <button onClick={() => onEdit(contact)}>< FaRegEdit size={15} />Sửa</button>
        <button onClick={() => onDelete(contact.id)}><RiDeleteBin6Line size={17}/>Xóa</button>
      </td>
    </tr>
  );
}

export default ContactItem;