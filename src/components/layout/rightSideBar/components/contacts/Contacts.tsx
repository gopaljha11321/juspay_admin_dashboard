import styles from "./Contacts.module.css";

import userIcon from "src/public/assets/images/userIcon.png";

type Contacts = {
  id: number;
  name: string;
  image: string;
};

const contacts = [
  {
    id: 1,
    name: "Gopal Jha",
    image: userIcon,
  },
  {
    id: 2,
    name: "Suresh Kumar",
    image: userIcon,
  },
  {
    id: 3,
    name: "Rajesh Kumar",
    image: userIcon,
  },
  {
    id: 4,
    name: "John Doe",
    image: userIcon,
  },
];

type ContactsItemProps = {
  contact: Contacts;
};

const ContactsIcon = ({ image }: { image: string }) => {
  return <img src={image} alt="Contact" width={24} height={24} />;
};

const ContactsItem = ({ contact }: ContactsItemProps) => {
  return (
    <div className={styles.contactItem} key={contact.id}>
      <ContactsIcon image={contact.image} />
      <div className={styles.contactsContent}>
        <div className={styles.contactsTitle}>{contact?.name}</div>
      </div>
    </div>
  );
};

export const Contacts = () => {
  return (
    <div className={styles.contact}>
      <div className={styles.contactHeader}>Contacts</div>

      {contacts.map((contact) => (
        <ContactsItem key={contact.id} contact={contact} />
      ))}
    </div>
  );
};

export default Contacts;
