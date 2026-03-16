import { IconType } from 'react-icons';
import styles from '../styles/StatCard.module.css';

interface StatCardProps {
  title: string;
  value: string | number;
  icon?: IconType;
}

const StatCard = ({ title, value, icon: Icon }: StatCardProps) => {
  return (
    <div className={`${styles.card} fade-in`}>
      {Icon && <Icon className={styles.icon} />}
      <h3 className={styles.title}>{title}</h3>
      <p className={styles.value}>{value}</p>
    </div>
  );
};

export default StatCard;