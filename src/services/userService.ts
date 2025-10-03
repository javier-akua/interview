export interface User {
  id: number;
  name: string;
  email: string;
  role: 'admin' | 'user' | 'guest';
  lastActive: Date;
  metadata: {
    loginCount: number;
    preferences: {
      theme: string;
      notifications: boolean;
    };
  };
}

export const fetchUser = async (userId: number): Promise<User> => {
  await new Promise(resolve => setTimeout(resolve, 300));

  return {
    id: userId,
    name: `User ${userId}`,
    email: `user${userId}@example.com`,
    role: userId === 1 ? 'admin' : 'user',
    lastActive: new Date(Date.now() - Math.random() * 86400000),
    metadata: {
      loginCount: Math.floor(Math.random() * 100),
      preferences: {
        theme: 'dark',
        notifications: true,
      },
    },
  };
};
