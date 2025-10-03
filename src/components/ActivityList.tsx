import { Activity } from '@/services/activityService';
import styles from './UserDashboard.module.css';

interface ActivityListProps {
  activities: Activity[];
  filter: string;
  sortOrder: 'asc' | 'desc';
  onFilterChange: (filter: string) => void;
  onSortChange: (sortOrder: 'asc' | 'desc') => void;
  onRefresh: () => void;
  formatTimestamp: (date: Date) => string;
}

export default function ActivityList({
  activities,
  filter,
  sortOrder,
  onFilterChange,
  onSortChange,
  onRefresh,
  formatTimestamp,
}: ActivityListProps) {
  return (
    <div className={styles.activitiesSection}>
      <div className={styles.activitiesHeader}>
        <h2>Activity Log</h2>
        <button onClick={onRefresh} className={styles.refreshBtn}>
          Refresh
        </button>
      </div>

      <div className={styles.controls}>
        <div className={styles.filterGroup}>
          <label>Filter:</label>
          <select value={filter} onChange={(e) => onFilterChange(e.target.value)}>
            <option value="all">All Activities</option>
            <option value="login">Login</option>
            <option value="logout">Logout</option>
            <option value="update_profile">Update Profile</option>
            <option value="view_dashboard">View Dashboard</option>
          </select>
        </div>

        <div className={styles.filterGroup}>
          <label>Sort:</label>
          <select value={sortOrder} onChange={(e) => onSortChange(e.target.value as 'asc' | 'desc')}>
            <option value="desc">Newest First</option>
            <option value="asc">Oldest First</option>
          </select>
        </div>
      </div>

      <div className={styles.activitiesList}>
        {activities.length === 0 ? (
          <p className={styles.noActivities}>No activities found</p>
        ) : (
          activities.map(activity => (
            <div key={activity.id} className={styles.activityItem}>
              <div>
                <div className={styles.activityAction}>{activity.action.replace('_', ' ')}</div>
                <div className={styles.activityId}>ID: {activity.id} | User: {activity.userId}</div>
              </div>
              <div className={styles.activityTime}>{formatTimestamp(activity.timestamp)}</div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
