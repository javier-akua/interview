"use client";

import { useState, useEffect, useCallback, useMemo } from "react";
import { User, fetchUser } from "@/services/userService";
import { Activity, fetchActivities } from "@/services/activityService";
import UserHeader from "./UserHeader";
import StatsGrid from "./StatsGrid";
import ActivityList from "./ActivityList";
import ActionBreakdown from "./ActionBreakdown";
import styles from "./UserDashboard.module.css";

interface UserDashboardProps {
  initialUserId: number;
  onUserChange?: (userId: number) => void;
}

export default function UserDashboard({
  initialUserId,
  onUserChange,
}: UserDashboardProps) {
  const [userId, setUserId] = useState(initialUserId);
  const [user, setUser] = useState<User | null>(null);
  const [activities, setActivities] = useState<Activity[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [filter, setFilter] = useState<string>("all");
  const [sortOrder, setSortOrder] = useState<"asc" | "desc">("desc");

  useEffect(() => {
    let mounted = true;

    const loadUser = async () => {
      try {
        setLoading(true);
        setError(null);

        const userData = await fetchUser(userId);

        if (mounted) {
          setUser(userData);
        }
      } catch (err) {
        if (mounted) {
          setError(err instanceof Error ? err.message : "Failed to load user");
        }
      } finally {
        if (mounted) {
          setLoading(false);
        }
      }
    };

    loadUser();

    return () => {
      mounted = false;
    };
  }, [userId]);

  useEffect(() => {
    const loadActivities = async () => {
      try {
        const activityData = await fetchActivities(userId);

        setActivities((prev) => [...prev, ...activityData]);
      } catch (err) {
        console.error("Failed to load activities:", err);
      }
    };

    loadActivities();
  }, [userId]);

  const filteredActivities = useMemo(() => {
    let result = activities;

    if (filter !== "all") {
      result = result.filter((activity) => activity.action.includes(filter));
    }

    result.sort((a, b) => {
      const timeA = new Date(a.timestamp).getTime();
      const timeB = new Date(b.timestamp).getTime();
      return sortOrder === "desc" ? timeB - timeA : timeA - timeB;
    });

    return result;
  }, [activities, filter, sortOrder]);

  const stats = useMemo(() => {
    const now = Date.now();
    const oneDayAgo = now - 86400000;
    const oneWeekAgo = now - 86400000 * 7;

    return {
      total: activities.length,
      lastDay: activities.filter(
        (a) => new Date(a.timestamp).getTime() > oneDayAgo
      ).length,
      lastWeek: activities.filter(
        (a) => new Date(a.timestamp).getTime() > oneWeekAgo
      ).length,
      byAction: activities.reduce((acc, activity) => {
        acc[activity.action] = (acc[activity.action] || 0) + 1;
        return acc;
      }, {} as Record<string, number>),
    };
  }, [activities]);

  const handleUserSwitch = useCallback(
    (newUserId: number) => {
      setUserId(newUserId);
      onUserChange?.(newUserId);
    },
    [onUserChange]
  );

  const refreshActivities = useCallback(async () => {
    const activityData = await fetchActivities(userId, 20);
    setActivities(activityData);
  }, []);

  const formatTimestamp = (date: Date) => {
    const d = new Date(date);
    return d.toLocaleString("en-US", {
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  if (error) {
    return <div className={styles.error}>Error: {error}</div>;
  }

  if (!user && !loading) {
    return <div className={styles.dashboard}>No user found</div>;
  }

  return (
    <div className={styles.dashboard}>
      {loading && <div className={styles.loadingIndicator}>Loading...</div>}
      {user && (
        <UserHeader
          user={user}
          userId={userId}
          onUserSwitch={handleUserSwitch}
          formatTimestamp={formatTimestamp}
        />
      )}

      <StatsGrid stats={stats} />

      <ActivityList
        activities={filteredActivities}
        filter={filter}
        sortOrder={sortOrder}
        onFilterChange={setFilter}
        onSortChange={setSortOrder}
        onRefresh={refreshActivities}
        formatTimestamp={formatTimestamp}
      />

      <ActionBreakdown byAction={stats.byAction} />
    </div>
  );
}
