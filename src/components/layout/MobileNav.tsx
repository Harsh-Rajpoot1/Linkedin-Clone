import React from 'react';
import { useApp } from '../../context/AppContext';
import { Home, Users, PlusCircle, Bell, Briefcase } from 'lucide-react';

interface MobileNavProps {
  onOpenCreatePost: () => void;
}

export const MobileNav: React.FC<MobileNavProps> = ({ onOpenCreatePost }) => {
  const { 
    activeTab, 
    setActiveTab, 
    setViewingUser,
    pendingInvitations, 
    notifications 
  } = useApp();

  const unreadNotifsCount = notifications.filter(n => !n.read).length;
  const pendingInvitesCount = pendingInvitations.length;

  return (
    <div className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-white border-t border-gray-200 flex items-center justify-around h-14 px-2 shadow-lg">
      
      {/* Home */}
      <button
        onClick={() => {
          setViewingUser(null);
          setActiveTab('feed');
        }}
        className={`flex flex-col items-center justify-center flex-1 py-1 transition-colors ${
          activeTab === 'feed' ? 'text-black font-bold' : 'text-gray-500'
        }`}
      >
        <Home className="w-5 h-5" />
        <span className="text-[10px] mt-0.5">Home</span>
      </button>

      {/* Network */}
      <button
        onClick={() => {
          setViewingUser(null);
          setActiveTab('network');
        }}
        className={`flex flex-col items-center justify-center flex-1 py-1 relative transition-colors ${
          activeTab === 'network' ? 'text-black font-bold' : 'text-gray-500'
        }`}
      >
        <div className="relative">
          <Users className="w-5 h-5" />
          {pendingInvitesCount > 0 && (
            <span className="absolute -top-1 -right-2 bg-[#cc1016] text-white text-[9px] font-bold px-1 rounded-full">
              {pendingInvitesCount}
            </span>
          )}
        </div>
        <span className="text-[10px] mt-0.5">Network</span>
      </button>

      {/* Post */}
      <button
        onClick={onOpenCreatePost}
        className="flex flex-col items-center justify-center flex-1 py-1 text-gray-500 hover:text-black transition-colors"
      >
        <PlusCircle className="w-6 h-6 text-[#0a66c2]" />
        <span className="text-[10px] mt-0.5">Post</span>
      </button>

      {/* Notifications */}
      <button
        onClick={() => {
          setViewingUser(null);
          setActiveTab('notifications');
        }}
        className={`flex flex-col items-center justify-center flex-1 py-1 relative transition-colors ${
          activeTab === 'notifications' ? 'text-black font-bold' : 'text-gray-500'
        }`}
      >
        <div className="relative">
          <Bell className="w-5 h-5" />
          {unreadNotifsCount > 0 && (
            <span className="absolute -top-1 -right-2 bg-[#cc1016] text-white text-[9px] font-bold px-1 rounded-full">
              {unreadNotifsCount}
            </span>
          )}
        </div>
        <span className="text-[10px] mt-0.5">Alerts</span>
      </button>

      {/* Jobs */}
      <button
        onClick={() => {
          setViewingUser(null);
          setActiveTab('jobs');
        }}
        className={`flex flex-col items-center justify-center flex-1 py-1 transition-colors ${
          activeTab === 'jobs' ? 'text-black font-bold' : 'text-gray-500'
        }`}
      >
        <Briefcase className="w-5 h-5" />
        <span className="text-[10px] mt-0.5">Jobs</span>
      </button>

    </div>
  );
};

