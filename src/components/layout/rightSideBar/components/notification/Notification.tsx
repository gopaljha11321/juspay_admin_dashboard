import styles from "./Notification.module.css";

import userIcon from "src/public/assets/images/user.png";
import systemIcon from "src/public/assets/images/radio.png";
import bugIcon from "src/public/assets/images/bug.png";

enum NotificationType {
  BUG = "bug",
  USER = "user",
  SYSTEM = "system",
}

type Notification = {
  id: number;
  title: string;
  date: string;
  type: NotificationType;
};

const notifications = [
  {
    id: 1,
    title: "You have a bug that needs to fix as soon as possible",
    date: "Just now",
    type: NotificationType.BUG,
  },
  {
    id: 2,
    title: "New user registered",
    date: "59 minutes ago",
    type: NotificationType.USER,
  },
  {
    id: 3,
    title: "You have a bug that needs to fix as soon as possible",
    date: "12 hours ago",
    type: NotificationType.BUG,
  },
  {
    id: 4,
    title: "You have a bug that needs to fix as soon as possible",
    date: "Today, 11:59 AM",
    type: NotificationType.SYSTEM,
  },
];

type NotificationItemProps = {
  notification: Notification;
};

const NotificationTypeIcon = ({ type }: { type: NotificationType }) => {
  switch (type) {
    case NotificationType.BUG:
      return <img src={bugIcon} alt="Bug" width={24} height={24} />;
    case NotificationType.USER:
      return <img src={userIcon} alt="User" width={24} height={24} />;
    case NotificationType.SYSTEM:
      return <img src={systemIcon} alt="System" width={24} height={24} />;
  }
};

const NotificationItem = ({ notification }: NotificationItemProps) => {
  return (
    <div className={styles.notificationItem}>
      <NotificationTypeIcon type={notification.type} />
      <div className={styles.notificationContent}>
        <div className={styles.notificationTitle}>{notification?.title}</div>
        <div className={styles.notificationTime}>{notification.date}</div>
      </div>
    </div>
  );
};

export const Notification = () => {
  return (
    <div className={styles.notification}>
      <div className={styles.notificationHeader}>Notifications</div>

      {notifications.map((notification) => (
        <NotificationItem key={notification.id} notification={notification} />
      ))}
    </div>
  );
};

export default Notification;
