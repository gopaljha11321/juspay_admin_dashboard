import styles from "./RightSideBar.module.css";
import { Activities } from "./components/activities";
import { Notification } from "./components/notification";
import { Contacts } from "./components/contacts";
import { useRightSidebar } from "src/context/RightSidebarContext";

const RightSidebar = () => {
  const { isOpen } = useRightSidebar();

  if (!isOpen) {
    return null;
  }

  return (
    <aside className={styles.rightSidebar}>
      <Notification />
      <Activities />
      <Contacts />
    </aside>
  );
};

export default RightSidebar;
