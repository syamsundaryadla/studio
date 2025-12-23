export type User = {
  id: string;
  name: string;
  email: string;
  college: string;
  year: string;
  avatarUrl: string;
  skills: Skill[];
  experience: 'Beginner' | 'Intermediate' | 'Advanced';
  availability: string;
  github?: string;
  portfolio?: string;
  isPremium: boolean;
  meetingsThisMonth: number;
};

export type Skill = {
  name: string;
  highlighted?: boolean;
};

export type Hackathon = {
  id: string;
  name:string;
  date: string;
  duration: string;
  description: string;
  imageUrl: string;
  participants: string[]; // array of user ids
};

export type Message = {
  id: string;
  senderId: string;
  receiverId: string;
  content: string;
  timestamp: string;
};

export type Connection = {
  userId1: string;
  userId2: string;
  status: 'pending' | 'accepted' | 'declined';
};
