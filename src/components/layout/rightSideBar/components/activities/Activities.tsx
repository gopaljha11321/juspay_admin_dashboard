import styles from "./Activities.module.css";

import userIcon from "src/public/assets/images/userIcon.png";

type Activity = {
  id: number;
  title: string;
  date: string;
  image: string;
};

const activities = [
  {
    id: 1,
    title: "You have a bug that needs to fix as soon as possible",
    date: "Just now",
    image: userIcon,
  },
  {
    id: 2,
    title: "New user registered",
    date: "59 minutes ago",
    image: userIcon,
  },
  {
    id: 3,
    title: "You have a bug that needs to fix as soon as possible",
    date: "12 hours ago",
    image: userIcon,
  },
  {
    id: 4,
    title: "You have a bug that needs to fix as soon as possible",
    date: "Today, 11:59 AM",
    image: userIcon,
  },
];

type ActivitiesItemProps = {
  activity: Activity;
};

const ActivitiesImage = ({ image }: { image: string }) => {
  return <img src={image} alt="Activity" width={24} height={24} />;
};

const ActivitiesItem = ({ activity }: ActivitiesItemProps) => {
  return (
    <div className={styles.activitiesItem}>
      <ActivitiesImage image={activity.image} />
      <div className={styles.activitiesContent}>
        <div className={styles.activitiesTitle}>{activity?.title}</div>
        <div className={styles.activitiesTime}>{activity.date}</div>
      </div>
    </div>
  );
};

export const Activities = () => {
  return (
    <div className={styles.activities}>
      <div className={styles.activitiesHeader}>Activities</div>

      {activities.map((activity) => (
        <ActivitiesItem key={activity.id} activity={activity} />
      ))}
    </div>
  );
};

export default Activities;
