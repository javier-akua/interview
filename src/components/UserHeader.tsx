import { User } from '@/services/userService';
import styles from './UserDashboard.module.css';

interface UserHeaderProps {
  user: User;
  userId: number;
  onUserSwitch: (userId: number) => void;
  formatTimestamp: (date: Date) => string;
}

export default function UserHeader({ user, userId, onUserSwitch, formatTimestamp }: UserHeaderProps) {
  return (
    <div className={styles.header}>
      <div className={styles.userInfo}>
        <h1>{user.name}</h1>
        <span className={styles.roleBadge}>{user.role}</span>
        <p className={styles.email}>{user.email}</p>
        <p className={styles.meta}>
          Logins: {user.metadata.loginCount} |
          Last active: {formatTimestamp(user.lastActive)}
        </p>
      </div>

      <div className={styles.userSwitcher}>
        <label htmlFor="user-select">Switch User:</label>
        <select
          id="user-select"
          value={userId}
          onChange={(e) => onUserSwitch(Number(e.target.value))}
        >
          {[1, 2, 3, 4, 5].map(id => (
            <option key={id} value={id}>User {id}</option>
          ))}
        </select>
      </div>
    </div>
  );
}
