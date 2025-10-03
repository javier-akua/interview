import { useState, useEffect } from "react";

interface User {
  id: number;
  name: string;
  email: string;
  lastActive: string;
}

interface UserProfileCardProps {
  userId: number;
}

export default function UserProfileCard({ userId }: UserProfileCardProps) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchUser = async () => {
      try {
        setLoading(true);
        setError(null);

        const response = await fetch(`/api/users/${userId}`);

        if (!response.ok) {
          throw new Error("Failed to fetch user");
        }

        const data = await response.json();
        setUser(data);
      } catch (err) {
        setError(err instanceof Error ? err.message : "An error occurred");
      } finally {
        setLoading(false);
      }
    };

    fetchUser();
  }, []);

  const formatLastActive = (dateString: string) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffInHours = Math.floor(
      (now.getTime() - date.getTime()) / (1000 * 60 * 60)
    );

    if (diffInHours < 1) return "Active now";
    if (diffInHours < 24) return `Active ${diffInHours}h ago`;
    return `Active ${Math.floor(diffInHours / 24)}d ago`;
  };

  if (loading) {
    return <div className="card">Loading...</div>;
  }

  if (error) {
    return <div className="card error">Error: {error}</div>;
  }

  if (!user) {
    return <div className="card">No user found</div>;
  }

  return (
    <div className="card">
      <div className="user-header">
        <h2>{user.name}</h2>
        <span className="user-id">#{user.id}</span>
      </div>
      <p className="email">{user.email}</p>
      <p className="last-active">{formatLastActive(user.lastActive)}</p>

      <style jsx>{`
        .card {
          border: 1px solid #ddd;
          border-radius: 8px;
          padding: 20px;
          max-width: 400px;
          margin: 20px;
        }

        .user-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 12px;
        }

        .user-header h2 {
          margin: 0;
          font-size: 24px;
        }

        .user-id {
          color: #666;
          font-size: 14px;
        }

        .email {
          color: #444;
          margin: 8px 0;
        }

        .last-active {
          color: #888;
          font-size: 14px;
        }

        .error {
          border-color: #f44336;
          color: #f44336;
        }
      `}</style>
    </div>
  );
}
