export interface Activity {
  id: string;
  userId: number;
  action: string;
  timestamp: Date;
  details: Record<string, any>;
}

export const fetchActivities = async (
  userId: number,
  limit: number = 10
): Promise<Activity[]> => {
  const delay = userId === 1 || userId === 3 ? 2000 : 300;
  await new Promise((resolve) => setTimeout(resolve, delay));

  const userSpecificActions = [
    `user${userId}_login`,
    `user${userId}_logout`,
    `user${userId}_update_profile`,
    `user${userId}_view_dashboard`,
  ];

  return Array.from({ length: limit }, (_, i) => ({
    id: `user${userId}-activity${i}`,
    userId,
    action: userSpecificActions[Math.floor(Math.random() * 4)],
    timestamp: new Date(Date.now() - Math.random() * 86400000 * 7),
    details: { ip: "192.168.1.1" },
  }));
};
