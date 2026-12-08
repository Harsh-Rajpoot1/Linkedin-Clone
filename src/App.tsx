import React, { useState } from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { Navbar } from './components/layout/Navbar';
import { MobileNav } from './components/layout/MobileNav';
import { FeedPage } from './components/feed/FeedPage';
import { NetworkPage } from './components/network/NetworkPage';
import { JobsPage } from './components/jobs/JobsPage';
import { MessagingPage } from './components/messaging/MessagingPage';
import { NotificationsPage } from './components/notifications/NotificationsPage';
import { ProfilePage } from './components/profile/ProfilePage';
import { Toast } from './components/common/Toast';
import { PostJobModal } from './components/modals/PostJobModal';
import { CreatePostModal } from './components/modals/CreatePostModal';

const MainContent: React.FC = () => {
  const { activeTab } = useApp();
  const [isPostJobOpen, setIsPostJobOpen] = useState(false);
  const [isCreatePostOpen, setIsCreatePostOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#f4f2ee] pb-16 md:pb-8 text-[#191919] flex flex-col">
      <Navbar 
        onOpenPostJobModal={() => setIsPostJobOpen(true)} 
        onOpenCreatePostModal={() => setIsCreatePostOpen(true)} 
      />

      <div className="flex-1">
        {activeTab === 'feed' && <FeedPage />}
        {activeTab === 'network' && <NetworkPage />}
        {activeTab === 'jobs' && <JobsPage />}
        {activeTab === 'messaging' && <MessagingPage />}
        {activeTab === 'notifications' && <NotificationsPage />}
        {activeTab === 'profile' && <ProfilePage />}
      </div>

      <MobileNav onOpenCreatePost={() => setIsCreatePostOpen(true)} />
      <Toast />

      {/* Global Modals */}
      <PostJobModal
        isOpen={isPostJobOpen}
        onClose={() => setIsPostJobOpen(false)}
      />

      <CreatePostModal
        isOpen={isCreatePostOpen}
        onClose={() => setIsCreatePostOpen(false)}
      />
    </div>
  );
};

export const App: React.FC = () => {
  return (
    <AppProvider>
      <MainContent />
    </AppProvider>
  );
};

export default App;

