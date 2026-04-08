interface UserProfile {
  id: string;
  name: string;
  email: string;
  avatarUrl?: string;
}

interface UserSettings {
  theme: 'light' | 'dark';
  notificationsEnabled: boolean;
}

export type User = UserProfile & UserSettings;