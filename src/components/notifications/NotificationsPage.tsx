import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { 
  Bell, 
  CheckCheck, 
  MessageSquare, 
  ThumbsUp, 
  UserPlus, 
  Briefcase, 
  Eye, 
  Settings, 
  Trash2 
} from 'lucide-react';
import { NotificationType } from '../../types';

export const NotificationsPage: React.FC = () => {
  const { 
    notifications, 
    markNotificationAsRead, 
    markAllNotificationsAsRead, 
    viewUserProfile,
    setActiveTab 
  } = useApp();

  const [filter, setFilter] = useState<'all' | 'my_posts' | 'mentions' | 'jobs'>('all');

  const filteredNotifications = notifications.filter(n => {
    if (filter === 'my_posts') return n.type === 'like' || n.type === 'comment';
    if (filter === 'mentions') return n.type === 'comment';
    if (filter === 'jobs') return n.type === 'job_alert';
    return true;
  });

  const getNotificationIcon = (type: NotificationType) => {
    switch (type) {
      case 'like':
        return <ThumbsUp className="w-4 h-4 text-blue-500" />;
      case 'comment':
        return <MessageSquare className="w-4 h-4 text-emerald-500" />;
      case 'connection_request':
      case 'connection_accepted':
        return <UserPlus className="w-4 h-4 text-purple-500" />;
      case 'job_alert':
        return <Briefcase className="w-4 h-4 text-amber-500" />;
      case 'profile_view':
        return <Eye className="w-4 h-4 text-[#0a66c2]" />;
    }
  };

  const handleNotificationClick = (n: typeof notifications[0]) => {
    markNotificationAsRead(n.id);
    if (n.type === 'job_alert') {
      setActiveTab('jobs');
    } else if (n.type === 'like' || n.type === 'comment') {
      setActiveTab('feed');
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5">
      <div className="flex flex-col md:flex-row gap-5 items-start">
        
        {/* Left column: Manage notifications */}
        <aside className="w-full md:w-60 lg:w-64 shrink-0">
          <div className="bg-white rounded-xl border border-[#e0dfdc] p-4 shadow-sm space-y-3">
            <h3 className="font-bold text-gray-900 text-sm">Notifications</h3>
            <p className="text-xs text-gray-500 leading-relaxed">
              You have notifications enabled for updates, mentions, jobs and network activity.
            </p>

            <div className="pt-2 border-t border-gray-100">
              <button
                onClick={markAllNotificationsAsRead}
                className="w-full py-1.5 px-3 text-xs font-semibold text-[#0a66c2] hover:bg-blue-50 border border-[#0a66c2] rounded-full transition-colors flex items-center justify-center gap-1.5"
              >
                <CheckCheck className="w-4 h-4" />
                <span>Mark all as read</span>
              </button>
            </div>
          </div>
        </aside>

        {/* Center column: Notification Feed */}
        <main className="flex-1 w-full max-w-2xl bg-white rounded-xl border border-[#e0dfdc] shadow-sm overflow-hidden">
          
          {/* Header filter pills */}
          <div className="p-3.5 border-b border-gray-100 flex items-center gap-2 overflow-x-auto text-xs">
            <button
              onClick={() => setFilter('all')}
              className={`px-3 py-1 rounded-full font-semibold border transition-colors ${
                filter === 'all' 
                  ? 'bg-emerald-800 text-white border-emerald-800' 
                  : 'text-gray-600 border-gray-300 hover:bg-gray-100'
              }`}
            >
              All
            </button>
            <button
              onClick={() => setFilter('my_posts')}
              className={`px-3 py-1 rounded-full font-semibold border transition-colors ${
                filter === 'my_posts' 
                  ? 'bg-emerald-800 text-white border-emerald-800' 
                  : 'text-gray-600 border-gray-300 hover:bg-gray-100'
              }`}
            >
              My Posts
            </button>
            <button
              onClick={() => setFilter('mentions')}
              className={`px-3 py-1 rounded-full font-semibold border transition-colors ${
                filter === 'mentions' 
                  ? 'bg-emerald-800 text-white border-emerald-800' 
                  : 'text-gray-600 border-gray-300 hover:bg-gray-100'
              }`}
            >
              Mentions
            </button>
            <button
              onClick={() => setFilter('jobs')}
              className={`px-3 py-1 rounded-full font-semibold border transition-colors ${
                filter === 'jobs' 
                  ? 'bg-emerald-800 text-white border-emerald-800' 
                  : 'text-gray-600 border-gray-300 hover:bg-gray-100'
              }`}
            >
              Jobs
            </button>
          </div>

          {/* Notifications List */}
          <div className="divide-y divide-gray-100">
            {filteredNotifications.length === 0 ? (
              <div className="p-10 text-center text-xs text-gray-400">
                No notifications to display in this category.
              </div>
            ) : (
              filteredNotifications.map(item => (
                <div
                  key={item.id}
                  onClick={() => handleNotificationClick(item)}
                  className={`p-4 flex items-start gap-3.5 cursor-pointer transition-colors ${
                    !item.read ? 'bg-blue-50/40 hover:bg-blue-50/70' : 'hover:bg-gray-50'
                  }`}
                >
                  <div className="relative shrink-0 mt-0.5">
                    <img
                      src={item.actor.avatar}
                      alt={item.actor.name}
                      className="w-12 h-12 rounded-full object-cover ring-1 ring-gray-200"
                    />
                    <span className="absolute -bottom-1 -right-1 bg-white rounded-full p-0.5 shadow-sm border border-gray-200">
                      {getNotificationIcon(item.type)}
                    </span>
                  </div>

                  <div className="flex-1 min-w-0">
                    <h4 className="text-xs sm:text-sm font-semibold text-gray-900 leading-snug">
                      {item.title}
                    </h4>
                    <p className="text-xs text-gray-600 mt-0.5 leading-relaxed">
                      {item.description}
                    </p>
                    <span className="text-[11px] text-gray-400 mt-1 block">
                      {item.timestamp}
                    </span>
                  </div>

                  {!item.read && (
                    <span className="w-2.5 h-2.5 bg-[#0a66c2] rounded-full shrink-0 mt-2"></span>
                  )}
                </div>
              ))
            )}
          </div>
        </main>

      </div>
    </div>
  );
};

