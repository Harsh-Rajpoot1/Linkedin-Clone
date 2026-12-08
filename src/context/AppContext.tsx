import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import {
  User,
  Post,
  Job,
  Conversation,
  Message,
  NotificationItem,
  ReactionType,
  PollData,
  Experience,
  Education
} from '../types';
import {
  currentUser as initialCurrentUser,
  sampleUsers as initialSampleUsers,
  initialPosts,
  initialJobs,
  initialConversations,
  initialMessages,
  initialNotifications,
  initialPendingInvitations
} from '../data/mockData';

interface ToastInfo {
  message: string;
  type?: 'success' | 'info' | 'error';
}

interface AppContextType {
  currentUser: User;
  activeTab: 'feed' | 'network' | 'jobs' | 'messaging' | 'notifications' | 'profile';
  setActiveTab: (tab: 'feed' | 'network' | 'jobs' | 'messaging' | 'notifications' | 'profile') => void;
  viewingUser: User | null;
  setViewingUser: (user: User | null) => void;
  posts: Post[];
  jobs: Job[];
  networkUsers: User[];
  pendingInvitations: typeof initialPendingInvitations;
  conversations: Conversation[];
  messages: Record<string, Message[]>;
  activeConversationId: string | null;
  setActiveConversationId: (id: string | null) => void;
  notifications: NotificationItem[];
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  selectedJob: Job | null;
  setSelectedJob: (job: Job | null) => void;
  toast: ToastInfo | null;
  showToast: (message: string, type?: 'success' | 'info' | 'error') => void;

  // Post actions
  createPost: (data: { content: string; mediaUrl?: string; mediaType?: 'image' | 'video' | 'poll'; pollData?: PollData; visibility?: 'Public' | 'Connections' | 'Only me' }) => void;
  deletePost: (postId: string) => void;
  reactToPost: (postId: string, reaction: ReactionType) => void;
  commentOnPost: (postId: string, text: string) => void;
  deleteComment: (postId: string, commentId: string) => void;
  toggleRepost: (postId: string) => void;
  toggleSavePost: (postId: string) => void;
  voteOnPoll: (postId: string, optionId: string) => void;

  // Network actions
  connectUser: (userId: string) => void;
  acceptInvitation: (invitationId: string) => void;
  ignoreInvitation: (invitationId: string) => void;
  disconnectUser: (userId: string) => void;

  // Job actions
  applyToJob: (jobId: string, details?: { resumeName?: string; note?: string }) => void;
  postJob: (job: Omit<Job, 'id' | 'applicantsCount' | 'postedAt' | 'hasApplied'>) => void;
  toggleSaveJob: (jobId: string) => void;

  // Messaging actions
  sendMessage: (conversationId: string, text: string) => void;
  startConversationWithUser: (user: User) => void;

  // Notification actions
  markNotificationAsRead: (notificationId: string) => void;
  markAllNotificationsAsRead: () => void;

  // Profile actions
  updateProfile: (updatedData: Partial<User>) => void;
  addExperience: (exp: Omit<Experience, 'id'>) => void;
  addEducation: (edu: Omit<Education, 'id'>) => void;
  addSkill: (name: string) => void;
  endorseSkill: (targetUserId: string, skillId: string) => void;
  toggleOpenToWork: () => void;
  toggleHiring: () => void;
  viewUserProfile: (user: User) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

const LOCAL_STORAGE_PREFIX = 'linkedin_clone_v4_';

function getStored<T>(key: string, defaultValue: T): T {
  try {
    const item = localStorage.getItem(LOCAL_STORAGE_PREFIX + key);
    return item ? JSON.parse(item) : defaultValue;
  } catch (e) {
    console.error('Error reading localStorage', e);
    return defaultValue;
  }
}

function setStored<T>(key: string, value: T): void {
  try {
    localStorage.setItem(LOCAL_STORAGE_PREFIX + key, JSON.stringify(value));
  } catch (e) {
    console.error('Error writing localStorage', e);
  }
}

export const AppProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [currentUser, setCurrentUser] = useState<User>(() => getStored('currentUser', initialCurrentUser));
  const [activeTab, setActiveTab] = useState<'feed' | 'network' | 'jobs' | 'messaging' | 'notifications' | 'profile'>('feed');
  const [viewingUser, setViewingUser] = useState<User | null>(null);

  const [posts, setPosts] = useState<Post[]>(() => getStored('posts', initialPosts));
  const [jobs, setJobs] = useState<Job[]>(() => getStored('jobs', initialJobs));
  const [networkUsers, setNetworkUsers] = useState<User[]>(() => getStored('networkUsers', initialSampleUsers));
  const [pendingInvitations, setPendingInvitations] = useState(() => getStored('pendingInvitations', initialPendingInvitations));
  const [conversations, setConversations] = useState<Conversation[]>(() => getStored('conversations', initialConversations));
  const [messages, setMessages] = useState<Record<string, Message[]>>(() => getStored('messages', initialMessages));
  const [activeConversationId, setActiveConversationId] = useState<string | null>(initialConversations[0]?.id || null);
  const [notifications, setNotifications] = useState<NotificationItem[]>(() => getStored('notifications', initialNotifications));
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedJob, setSelectedJob] = useState<Job | null>(() => initialJobs[0] || null);
  const [toast, setToast] = useState<ToastInfo | null>(null);

  // Sync to localStorage
  useEffect(() => { setStored('currentUser', currentUser); }, [currentUser]);
  useEffect(() => { setStored('posts', posts); }, [posts]);
  useEffect(() => { setStored('jobs', jobs); }, [jobs]);
  useEffect(() => { setStored('networkUsers', networkUsers); }, [networkUsers]);
  useEffect(() => { setStored('pendingInvitations', pendingInvitations); }, [pendingInvitations]);
  useEffect(() => { setStored('conversations', conversations); }, [conversations]);
  useEffect(() => { setStored('messages', messages); }, [messages]);
  useEffect(() => { setStored('notifications', notifications); }, [notifications]);

  const showToast = (message: string, type: 'success' | 'info' | 'error' = 'info') => {
    setToast({ message, type });
    setTimeout(() => {
      setToast(null);
    }, 4000);
  };

  const createPost = (data: {
    content: string;
    mediaUrl?: string;
    mediaType?: 'image' | 'video' | 'poll';
    pollData?: PollData;
    visibility?: 'Public' | 'Connections' | 'Only me'
  }) => {
    const newPost: Post = {
      id: 'post-' + Date.now(),
      author: currentUser,
      content: data.content,
      mediaUrl: data.mediaUrl,
      mediaType: data.mediaType || (data.pollData ? 'poll' : data.mediaUrl ? 'image' : undefined),
      pollData: data.pollData,
      reactions: { like: 0, celebrate: 0, support: 0, love: 0, insightful: 0, funny: 0 },
      userReaction: null,
      commentsCount: 0,
      comments: [],
      repostsCount: 0,
      isSaved: false,
      createdAt: 'Just now',
      visibility: data.visibility || 'Public'
    };

    setPosts([newPost, ...posts]);
    showToast('Post published to your feed!', 'success');
  };

  const deletePost = (postId: string) => {
    setPosts(posts.filter(p => p.id !== postId));
    showToast('Post deleted', 'info');
  };

  const reactToPost = (postId: string, reaction: ReactionType) => {
    setPosts(posts.map(post => {
      if (post.id !== postId) return post;

      const currentReaction = post.userReaction;
      const newReactions = { ...post.reactions };

      // If user clicks the exact same reaction, toggle off
      if (currentReaction === reaction) {
        newReactions[reaction] = Math.max(0, newReactions[reaction] - 1);
        return {
          ...post,
          userReaction: null,
          reactions: newReactions
        };
      }

      // If switching from an existing reaction, decrement old one
      if (currentReaction) {
        newReactions[currentReaction] = Math.max(0, newReactions[currentReaction] - 1);
      }

      // Increment new reaction
      newReactions[reaction] = (newReactions[reaction] || 0) + 1;

      return {
        ...post,
        userReaction: reaction,
        reactions: newReactions
      };
    }));
  };

  const commentOnPost = (postId: string, text: string) => {
    if (!text.trim()) return;

    const newComment = {
      id: 'cmt-' + Date.now(),
      author: {
        id: currentUser.id,
        name: currentUser.name,
        headline: currentUser.headline,
        avatar: currentUser.avatar
      },
      content: text.trim(),
      likesCount: 0,
      userLiked: false,
      createdAt: 'Just now'
    };

    setPosts(posts.map(post => {
      if (post.id !== postId) return post;
      return {
        ...post,
        commentsCount: post.commentsCount + 1,
        comments: [...post.comments, newComment]
      };
    }));

    showToast('Comment posted', 'success');
  };

  const deleteComment = (postId: string, commentId: string) => {
    setPosts(posts.map(post => {
      if (post.id !== postId) return post;
      return {
        ...post,
        commentsCount: Math.max(0, post.commentsCount - 1),
        comments: post.comments.filter(c => c.id !== commentId)
      };
    }));
    showToast('Comment removed', 'info');
  };

  const toggleRepost = (postId: string) => {
    setPosts(posts.map(post => {
      if (post.id !== postId) return post;
      const isReposted = !post.isReposted;
      return {
        ...post,
        isReposted,
        repostsCount: isReposted ? post.repostsCount + 1 : Math.max(0, post.repostsCount - 1)
      };
    }));
    showToast('Post reposted to your network', 'success');
  };

  const toggleSavePost = (postId: string) => {
    setPosts(posts.map(post => {
      if (post.id !== postId) return post;
      const isSaved = !post.isSaved;
      showToast(isSaved ? 'Post saved to your items' : 'Post removed from saved items', 'info');
      return {
        ...post,
        isSaved
      };
    }));
  };

  const voteOnPoll = (postId: string, optionId: string) => {
    setPosts(posts.map(post => {
      if (post.id !== postId || !post.pollData) return post;
      if (post.pollData.userVotedOptionId) return post; // already voted

      const updatedOptions = post.pollData.options.map(opt => {
        if (opt.id === optionId) {
          return { ...opt, votes: opt.votes + 1 };
        }
        return opt;
      });

      return {
        ...post,
        pollData: {
          ...post.pollData,
          options: updatedOptions,
          totalVotes: post.pollData.totalVotes + 1,
          userVotedOptionId: optionId
        }
      };
    }));
    showToast('Vote recorded!', 'success');
  };

  // Network actions
  const connectUser = (userId: string) => {
    setNetworkUsers(networkUsers.map(user => {
      if (user.id !== userId) return user;
      return { ...user, isPending: true };
    }));
    showToast('Invitation sent!', 'success');
  };

  const acceptInvitation = (invitationId: string) => {
    const inv = pendingInvitations.find(i => i.id === invitationId);
    if (!inv) return;

    setPendingInvitations(pendingInvitations.filter(i => i.id !== invitationId));

    // Add or update in networkUsers
    setNetworkUsers(prev => {
      const exists = prev.some(u => u.id === inv.user.id);
      if (exists) {
        return prev.map(u => u.id === inv.user.id ? { ...u, isConnected: true, isPending: false } : u);
      }
      return [{ ...inv.user, isConnected: true }, ...prev];
    });

    // Increment current user connections
    setCurrentUser(prev => ({
      ...prev,
      connectionsCount: prev.connectionsCount + 1
    }));

    // Add notification
    const newNotif: NotificationItem = {
      id: 'notif-' + Date.now(),
      type: 'connection_accepted',
      title: 'Connection Accepted',
      description: `You and ${inv.user.name} are now connected.`,
      actor: {
        id: inv.user.id,
        name: inv.user.name,
        avatar: inv.user.avatar
      },
      timestamp: 'Just now',
      read: false
    };
    setNotifications([newNotif, ...notifications]);

    showToast(`You are now connected with ${inv.user.name}`, 'success');
  };

  const ignoreInvitation = (invitationId: string) => {
    setPendingInvitations(pendingInvitations.filter(i => i.id !== invitationId));
    showToast('Invitation ignored', 'info');
  };

  const disconnectUser = (userId: string) => {
    setNetworkUsers(networkUsers.map(user => {
      if (user.id !== userId) return user;
      return { ...user, isConnected: false, isPending: false };
    }));
    setCurrentUser(prev => ({
      ...prev,
      connectionsCount: Math.max(0, prev.connectionsCount - 1)
    }));
    showToast('Connection removed', 'info');
  };

  // Job actions
  const applyToJob = (jobId: string, details?: { resumeName?: string; note?: string }) => {
    setJobs(jobs.map(job => {
      if (job.id !== jobId) return job;
      return {
        ...job,
        hasApplied: true,
        applicantsCount: job.applicantsCount + 1
      };
    }));

    if (selectedJob && selectedJob.id === jobId) {
      setSelectedJob({
        ...selectedJob,
        hasApplied: true,
        applicantsCount: selectedJob.applicantsCount + 1
      });
    }

    showToast(`Application submitted successfully! 🚀`, 'success');
  };

  const postJob = (jobData: Omit<Job, 'id' | 'applicantsCount' | 'postedAt' | 'hasApplied'>) => {
    const newJob: Job = {
      ...jobData,
      id: 'job-' + Date.now(),
      applicantsCount: 1,
      postedAt: 'Just now',
      hasApplied: false,
      postedBy: currentUser.id
    };

    setJobs([newJob, ...jobs]);
    setSelectedJob(newJob);
    showToast('Job listing published to LinkedIn Jobs!', 'success');
  };

  const toggleSaveJob = (jobId: string) => {
    setJobs(jobs.map(job => {
      if (job.id !== jobId) return job;
      const isSaved = !job.isSaved;
      showToast(isSaved ? 'Job saved' : 'Job removed from saved', 'info');
      return { ...job, isSaved };
    }));

    if (selectedJob && selectedJob.id === jobId) {
      setSelectedJob({
        ...selectedJob,
        isSaved: !selectedJob.isSaved
      });
    }
  };

  // Messaging actions
  const sendMessage = (conversationId: string, text: string) => {
    if (!text.trim()) return;

    const newMsg: Message = {
      id: 'msg-' + Date.now(),
      conversationId,
      senderId: currentUser.id,
      text: text.trim(),
      timestamp: 'Just now',
      read: true
    };

    setMessages(prev => ({
      ...prev,
      [conversationId]: [...(prev[conversationId] || []), newMsg]
    }));

    setConversations(conversations.map(conv => {
      if (conv.id !== conversationId) return conv;
      return {
        ...conv,
        lastMessage: text.trim(),
        lastMessageTimestamp: 'Just now'
      };
    }));

    // Trigger realistic reply after a delay for lively feel
    setTimeout(() => {
      const conv = conversations.find(c => c.id === conversationId);
      if (conv) {
        const replyMsg: Message = {
          id: 'reply-' + Date.now(),
          conversationId,
          senderId: conv.participant.id,
          text: `Thanks for following up, Alex! Really appreciate you reaching out. Let me review and follow up shortly.`,
          timestamp: 'Just now',
          read: false
        };

        setMessages(prev => ({
          ...prev,
          [conversationId]: [...(prev[conversationId] || []), replyMsg]
        }));

        setConversations(prev => prev.map(c => {
          if (c.id !== conversationId) return c;
          return {
            ...c,
            lastMessage: replyMsg.text,
            lastMessageTimestamp: 'Just now',
            unreadCount: (c.unreadCount || 0) + 1
          };
        }));
      }
    }, 4000);
  };

  const startConversationWithUser = (user: User) => {
    // Check if conversation exists
    let conv = conversations.find(c => c.participant.id === user.id);
    if (!conv) {
      const newConv: Conversation = {
        id: 'conv-' + Date.now(),
        participant: user,
        lastMessage: 'Conversation started',
        lastMessageTimestamp: 'Just now',
        unreadCount: 0
      };
      setConversations([newConv, ...conversations]);
      setActiveConversationId(newConv.id);
      setMessages(prev => ({ ...prev, [newConv.id]: [] }));
    } else {
      setActiveConversationId(conv.id);
    }
    setActiveTab('messaging');
  };

  // Notification actions
  const markNotificationAsRead = (notificationId: string) => {
    setNotifications(notifications.map(n => n.id === notificationId ? { ...n, read: true } : n));
  };

  const markAllNotificationsAsRead = () => {
    setNotifications(notifications.map(n => ({ ...n, read: true })));
    showToast('All notifications marked as read', 'info');
  };

  // Profile actions
  const updateProfile = (updatedData: Partial<User>) => {
    setCurrentUser(prev => ({ ...prev, ...updatedData }));
    showToast('Profile updated successfully', 'success');
  };

  const addExperience = (exp: Omit<Experience, 'id'>) => {
    const newExp: Experience = {
      ...exp,
      id: 'exp-' + Date.now()
    };
    setCurrentUser(prev => ({
      ...prev,
      experience: [newExp, ...prev.experience]
    }));
    showToast('Experience added', 'success');
  };

  const addEducation = (edu: Omit<Education, 'id'>) => {
    const newEdu: Education = {
      ...edu,
      id: 'edu-' + Date.now()
    };
    setCurrentUser(prev => ({
      ...prev,
      education: [newEdu, ...prev.education]
    }));
    showToast('Education added', 'success');
  };

  const addSkill = (name: string) => {
    if (!name.trim()) return;
    const newSkill = {
      id: 'sk-' + Date.now(),
      name: name.trim(),
      endorsements: 1,
      endorsedByCurrentUser: false
    };
    setCurrentUser(prev => ({
      ...prev,
      skills: [...prev.skills, newSkill]
    }));
    showToast('Skill added', 'success');
  };

  const endorseSkill = (targetUserId: string, skillId: string) => {
    if (viewingUser && viewingUser.id === targetUserId) {
      setViewingUser({
        ...viewingUser,
        skills: viewingUser.skills.map(s => {
          if (s.id === skillId) {
            const endorsed = !s.endorsedByCurrentUser;
            return {
              ...s,
              endorsedByCurrentUser: endorsed,
              endorsements: endorsed ? s.endorsements + 1 : Math.max(0, s.endorsements - 1)
            };
          }
          return s;
        })
      });
      showToast('Skill endorsed!', 'success');
    }
  };

  const toggleOpenToWork = () => {
    setCurrentUser(prev => ({
      ...prev,
      isOpenToWork: !prev.isOpenToWork
    }));
    showToast(currentUser.isOpenToWork ? 'Open to Work frame turned off' : 'Open to Work frame added to your profile!', 'success');
  };

  const toggleHiring = () => {
    setCurrentUser(prev => ({
      ...prev,
      isHiring: !prev.isHiring
    }));
    showToast(currentUser.isHiring ? 'Hiring badge turned off' : 'Hiring badge added to your profile!', 'success');
  };

  const viewUserProfile = (user: User) => {
    if (user.id === currentUser.id) {
      setViewingUser(null);
      setActiveTab('profile');
    } else {
      setViewingUser(user);
      setActiveTab('profile');
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <AppContext.Provider
      value={{
        currentUser,
        activeTab,
        setActiveTab,
        viewingUser,
        setViewingUser,
        posts,
        jobs,
        networkUsers,
        pendingInvitations,
        conversations,
        messages,
        activeConversationId,
        setActiveConversationId,
        notifications,
        searchQuery,
        setSearchQuery,
        selectedJob,
        setSelectedJob,
        toast,
        showToast,
        createPost,
        deletePost,
        reactToPost,
        commentOnPost,
        deleteComment,
        toggleRepost,
        toggleSavePost,
        voteOnPoll,
        connectUser,
        acceptInvitation,
        ignoreInvitation,
        disconnectUser,
        applyToJob,
        postJob,
        toggleSaveJob,
        sendMessage,
        startConversationWithUser,
        markNotificationAsRead,
        markAllNotificationsAsRead,
        updateProfile,
        addExperience,
        addEducation,
        addSkill,
        endorseSkill,
        toggleOpenToWork,
        toggleHiring,
        viewUserProfile
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};

