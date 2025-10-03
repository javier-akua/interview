import styles from './UserDashboard.module.css';

interface ActionBreakdownProps {
  byAction: Record<string, number>;
}

export default function ActionBreakdown({ byAction }: ActionBreakdownProps) {
  return (
    <div className={styles.actionBreakdown}>
      <h3>Action Breakdown</h3>
      {Object.entries(byAction).map(([action, count]) => (
        <div key={action} className={styles.breakdownItem}>
          <span>{action.replace('_', ' ')}</span>
          <span className={styles.count}>{count}</span>
        </div>
      ))}
    </div>
  );
}
