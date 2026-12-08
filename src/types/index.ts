export type ReactionType = 'like' | 'celebrate' | 'support' | 'love' | 'insightful' | 'funny';

export interface ReactionDetail {
  count: number;
  userReacted?: boolean;
}

export interface Reactions {
  like: number;
  celebrate: number;
  support: number;
  love: number;
  insightful: number;
  funny: number;
}

export interface Experience {
  id: string;
  title: string;
  company: string;
  companyLogo?: string;
  location: string;
  startDate: string;
  endDate?: string;
  current: boolean;
  description: string;
}

export interface Education {
  id: string;
  school: string;
  schoolLogo?: string;
  degree: string;
  fieldOfStudy: string;
  startDate: string;
  endDate: string;
}

export interface Skill {
  id: string;
  name: string;
  endorsements: number;
  endorsedByCurrentUser?: boolean;
}

export interface User {
  id: string;
  name: string;
  headline: string;
  avatar: string;
  coverImage: string;
  location: string;
  about: string;
  connectionsCount: number;
  followersCount: number;
  mutualConnections?: number;
  isOpenToWork: boolean;
  isHiring: boolean;
  experience: Experience[];
  education: Education[];
  skills: Skill[];
  isConnected?: boolean;
  isPending?: boolean;
  email?: string;
  phone?: string;
  website?: string;
}

export interface PollOption {
  id: string;
  text: string;
  votes: number;
}

export interface PollData {
  question: string;
  options: PollOption[];
  totalVotes: number;
  userVotedOptionId?: string;
  expiresIn?: string;
}

export interface Comment {
  id: string;
  author: {
    id: string;
    name: string;
    headline: string;
    avatar: string;
  };
  content: string;
  likesCount: number;
  userLiked?: boolean;
  createdAt: string;
}

export interface Post {
  id: string;
  author: User;
  content: string;
  mediaUrl?: string;
  mediaType?: 'image' | 'video' | 'poll';
  pollData?: PollData;
  reactions: Reactions;
  userReaction?: ReactionType | null;
  commentsCount: number;
  comments: Comment[];
  repostsCount: number;
  isReposted?: boolean;
  isSaved?: boolean;
  createdAt: string;
  visibility: 'Public' | 'Connections' | 'Only me';
}

export interface Job {
  id: string;
  title: string;
  company: string;
  companyLogo: string;
  location: string;
  workplaceType: 'On-site' | 'Hybrid' | 'Remote';
  jobType: 'Full-time' | 'Part-time' | 'Contract' | 'Internship';
  salary: string;
  description: string;
  requirements: string[];
  skillsRequired: string[];
  applicantsCount: number;
  postedAt: string;
  isSaved?: boolean;
  hasApplied?: boolean;
  postedBy?: string;
}

export interface Message {
  id: string;
  conversationId: string;
  senderId: string;
  text: string;
  timestamp: string;
  read: boolean;
}

export interface Conversation {
  id: string;
  participant: User;
  lastMessage: string;
  lastMessageTimestamp: string;
  unreadCount: number;
}

export type NotificationType = 
  | 'like' 
  | 'comment' 
  | 'connection_request' 
  | 'connection_accepted' 
  | 'job_alert' 
  | 'profile_view';

export interface NotificationItem {
  id: string;
  type: NotificationType;
  title: string;
  description: string;
  actor: {
    name: string;
    avatar: string;
    id: string;
  };
  timestamp: string;
  read: boolean;
  targetId?: string;
}

