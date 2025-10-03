import styles from './UserDashboard.module.css';

interface StatsGridProps {
  stats: {
    total: number;
    lastDay: number;
    lastWeek: number;
  };
}

export default function StatsGrid({ stats }: StatsGridProps) {
  return (
    <div className={styles.statsGrid}>
      <div className={styles.statCard}>
        <h3>Total Activities</h3>
        <p className={styles.statValue}>{stats.total}</p>
      </div>
      <div className={styles.statCard}>
        <h3>Last 24h</h3>
        <p className={styles.statValue}>{stats.lastDay}</p>
      </div>
      <div className={styles.statCard}>
        <h3>Last 7 days</h3>
        <p className={styles.statValue}>{stats.lastWeek}</p>
      </div>
    </div>
  );
}
