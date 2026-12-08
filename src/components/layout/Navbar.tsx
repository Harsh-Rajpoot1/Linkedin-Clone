import React, { useState, useRef, useEffect } from 'react';
import { useApp } from '../../context/AppContext';
import { 
  Home, 
  Users, 
  Briefcase, 
  MessageSquare, 
  Bell, 
  Search, 
  PlusSquare, 
  Plus, 
  ChevronDown, 
  ExternalLink,
  Check,
  UserCheck,
  BriefcaseBusiness,
  X
} from 'lucide-react';

interface NavbarProps {
  onOpenPostJobModal: () => void;
  onOpenCreatePostModal: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenPostJobModal, onOpenCreatePostModal }) => {
  const { 
    currentUser, 
    activeTab, 
    setActiveTab, 
    setViewingUser,
    pendingInvitations, 
    conversations, 
    notifications,
    searchQuery,
    setSearchQuery,
    networkUsers,
    jobs,
    posts,
    viewUserProfile
  } = useApp();

  const [meDropdownOpen, setMeDropdownOpen] = useState(false);
  const [searchFocused, setSearchFocused] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const searchRef = useRef<HTMLDivElement>(null);

  // Close dropdown on click outside
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setMeDropdownOpen(false);
      }
      if (searchRef.current && !searchRef.current.contains(e.target as Node)) {
        setSearchFocused(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const unreadMessagesCount = conversations.reduce((acc, conv) => acc + (conv.unreadCount || 0), 0);
  const unreadNotifsCount = notifications.filter(n => !n.read).length;
  const pendingInvitesCount = pendingInvitations.length;

  // Filter search results preview
  const filteredUsers = searchQuery.trim() 
    ? networkUsers.filter(u => u.name.toLowerCase().includes(searchQuery.toLowerCase()) || u.headline.toLowerCase().includes(searchQuery.toLowerCase())).slice(0, 3)
    : [];
  const filteredJobs = searchQuery.trim() 
    ? jobs.filter(j => j.title.toLowerCase().includes(searchQuery.toLowerCase()) || j.company.toLowerCase().includes(searchQuery.toLowerCase())).slice(0, 3)
    : [];

  return (
    <header className="sticky top-0 z-40 bg-white border-b border-[#e0dfdc] shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-14">
          
          {/* Left section: Logo & Search */}
          <div className="flex items-center gap-2 sm:gap-3 flex-1 max-w-md">
            {/* LinkedIn Logo */}
            <button 
              onClick={() => {
                setViewingUser(null);
                setActiveTab('feed');
              }}
              className="flex items-center text-[#0a66c2] hover:opacity-90 transition-opacity focus:outline-none"
              title="LinkedIn Home"
            >
              <svg className="w-9 h-9" viewBox="0 0 24 24" fill="currentColor">
                <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z"/>
              </svg>
            </button>

            {/* Search Bar */}
            <div className="relative flex-1" ref={searchRef}>
              <div className="relative flex items-center">
                <Search className="absolute left-3 w-4 h-4 text-gray-500 pointer-events-none" />
                <input
                  type="text"
                  placeholder="Search posts, jobs, people..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  onFocus={() => setSearchFocused(true)}
                  className="w-full pl-9 pr-8 py-1.5 bg-[#edf3f8] hover:bg-[#e2eaf0] focus:bg-white text-sm rounded-md border border-transparent focus:border-black focus:outline-none transition-all placeholder:text-gray-500 text-gray-900"
                />
                {searchQuery && (
                  <button 
                    onClick={() => setSearchQuery('')}
                    className="absolute right-2.5 text-gray-400 hover:text-gray-600"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>

              {/* Instant Search Dropdown */}
              {searchFocused && searchQuery.trim().length > 0 && (
                <div className="absolute left-0 right-0 mt-1.5 bg-white rounded-lg shadow-xl border border-gray-200 py-2 z-50 overflow-hidden animate-in fade-in slide-in-from-top-1 duration-150">
                  <div className="px-3 py-1 text-xs font-semibold text-gray-500 uppercase tracking-wider">
                    Quick Results
                  </div>
                  
                  {filteredUsers.length > 0 && (
                    <div className="mt-1">
                      <div className="px-3 py-1 text-[11px] font-medium text-gray-400">People</div>
                      {filteredUsers.map(user => (
                        <div
                          key={user.id}
                          onClick={() => {
                            viewUserProfile(user);
                            setSearchFocused(false);
                            setSearchQuery('');
                          }}
                          className="flex items-center gap-2.5 px-3 py-2 hover:bg-gray-100 cursor-pointer transition-colors"
                        >
                          <img src={user.avatar} alt={user.name} className="w-7 h-7 rounded-full object-cover" />
                          <div className="truncate">
                            <p className="text-xs font-semibold text-gray-900 truncate">{user.name}</p>
                            <p className="text-[11px] text-gray-500 truncate">{user.headline}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}

                  {filteredJobs.length > 0 && (
                    <div className="mt-1 border-t border-gray-100 pt-1">
                      <div className="px-3 py-1 text-[11px] font-medium text-gray-400">Jobs</div>
                      {filteredJobs.map(job => (
                        <div
                          key={job.id}
                          onClick={() => {
                            setActiveTab('jobs');
                            setSearchFocused(false);
                          }}
                          className="flex items-center gap-2.5 px-3 py-2 hover:bg-gray-100 cursor-pointer transition-colors"
                        >
                          <img src={job.companyLogo} alt={job.company} className="w-7 h-7 rounded object-cover" />
                          <div className="truncate">
                            <p className="text-xs font-semibold text-gray-900 truncate">{job.title}</p>
                            <p className="text-[11px] text-gray-500 truncate">{job.company} • {job.location}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}

                  {filteredUsers.length === 0 && filteredJobs.length === 0 && (
                    <div className="px-3 py-4 text-center text-xs text-gray-500">
                      Searching for "<span className="font-semibold">{searchQuery}</span>" in all posts & updates...
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>

          {/* Right section: Navigation Tabs & Profile */}
          <nav className="flex items-center space-x-1 sm:space-x-3 lg:space-x-6">
            
            {/* Home / Feed */}
            <button
              onClick={() => {
                setViewingUser(null);
                setActiveTab('feed');
              }}
              className={`flex flex-col items-center justify-center min-w-[50px] sm:min-w-[62px] h-14 relative transition-colors ${
                activeTab === 'feed' 
                  ? 'text-black border-b-2 border-black' 
                  : 'text-gray-500 hover:text-black'
              }`}
            >
              <Home className="w-5 h-5 sm:w-6 sm:h-6" />
              <span className="text-[11px] font-normal hidden sm:inline mt-0.5">Home</span>
            </button>

            {/* My Network */}
            <button
              onClick={() => {
                setViewingUser(null);
                setActiveTab('network');
              }}
              className={`flex flex-col items-center justify-center min-w-[50px] sm:min-w-[62px] h-14 relative transition-colors ${
                activeTab === 'network' 
                  ? 'text-black border-b-2 border-black' 
                  : 'text-gray-500 hover:text-black'
              }`}
            >
              <div className="relative">
                <Users className="w-5 h-5 sm:w-6 sm:h-6" />
                {pendingInvitesCount > 0 && (
                  <span className="absolute -top-1.5 -right-2 bg-[#cc1016] text-white text-[10px] font-bold px-1.5 py-0.2 rounded-full min-w-[16px] text-center leading-tight">
                    {pendingInvitesCount}
                  </span>
                )}
              </div>
              <span className="text-[11px] font-normal hidden sm:inline mt-0.5">My Network</span>
            </button>

            {/* Jobs */}
            <button
              onClick={() => {
                setViewingUser(null);
                setActiveTab('jobs');
              }}
              className={`flex flex-col items-center justify-center min-w-[50px] sm:min-w-[62px] h-14 relative transition-colors ${
                activeTab === 'jobs' 
                  ? 'text-black border-b-2 border-black' 
                  : 'text-gray-500 hover:text-black'
              }`}
            >
              <Briefcase className="w-5 h-5 sm:w-6 sm:h-6" />
              <span className="text-[11px] font-normal hidden sm:inline mt-0.5">Jobs</span>
            </button>

            {/* Messaging */}
            <button
              onClick={() => {
                setViewingUser(null);
                setActiveTab('messaging');
              }}
              className={`flex flex-col items-center justify-center min-w-[50px] sm:min-w-[62px] h-14 relative transition-colors ${
                activeTab === 'messaging' 
                  ? 'text-black border-b-2 border-black' 
                  : 'text-gray-500 hover:text-black'
              }`}
            >
              <div className="relative">
                <MessageSquare className="w-5 h-5 sm:w-6 sm:h-6" />
                {unreadMessagesCount > 0 && (
                  <span className="absolute -top-1.5 -right-2 bg-[#cc1016] text-white text-[10px] font-bold px-1.5 py-0.2 rounded-full min-w-[16px] text-center leading-tight">
                    {unreadMessagesCount}
                  </span>
                )}
              </div>
              <span className="text-[11px] font-normal hidden sm:inline mt-0.5">Messaging</span>
            </button>

            {/* Notifications */}
            <button
              onClick={() => {
                setViewingUser(null);
                setActiveTab('notifications');
              }}
              className={`flex flex-col items-center justify-center min-w-[50px] sm:min-w-[62px] h-14 relative transition-colors ${
                activeTab === 'notifications' 
                  ? 'text-black border-b-2 border-black' 
                  : 'text-gray-500 hover:text-black'
              }`}
            >
              <div className="relative">
                <Bell className="w-5 h-5 sm:w-6 sm:h-6" />
                {unreadNotifsCount > 0 && (
                  <span className="absolute -top-1.5 -right-2 bg-[#cc1016] text-white text-[10px] font-bold px-1.5 py-0.2 rounded-full min-w-[16px] text-center leading-tight">
                    {unreadNotifsCount}
                  </span>
                )}
              </div>
              <span className="text-[11px] font-normal hidden sm:inline mt-0.5">Notifications</span>
            </button>

            {/* Profile "Me" Dropdown */}
            <div className="relative" ref={dropdownRef}>
              <button
                onClick={() => setMeDropdownOpen(!meDropdownOpen)}
                className={`flex flex-col items-center justify-center min-w-[50px] sm:min-w-[56px] h-14 transition-colors ${
                  activeTab === 'profile' 
                    ? 'text-black border-b-2 border-black' 
                    : 'text-gray-500 hover:text-black'
                }`}
              >
                <img
                  src={currentUser.avatar}
                  alt={currentUser.name}
                  className="w-6 h-6 rounded-full object-cover ring-1 ring-gray-300"
                />
                <div className="flex items-center gap-0.5 mt-0.5">
                  <span className="text-[11px] font-normal hidden sm:inline">Me</span>
                  <ChevronDown className="w-3 h-3 text-gray-500" />
                </div>
              </button>

              {/* Dropdown Menu */}
              {meDropdownOpen && (
                <div className="absolute right-0 mt-1 w-64 bg-white rounded-lg shadow-xl border border-gray-200 py-3 z-50 animate-in fade-in slide-in-from-top-2 duration-150">
                  <div className="flex items-center gap-3 px-4 pb-3 border-b border-gray-100">
                    <img 
                      src={currentUser.avatar} 
                      alt={currentUser.name} 
                      className="w-12 h-12 rounded-full object-cover ring-2 ring-[#0a66c2]" 
                    />
                    <div className="truncate">
                      <h4 className="text-sm font-semibold text-gray-900 truncate">{currentUser.name}</h4>
                      <p className="text-xs text-gray-500 line-clamp-2 leading-tight">{currentUser.headline}</p>
                    </div>
                  </div>

                  <div className="px-4 py-2">
                    <button
                      onClick={() => {
                        setViewingUser(null);
                        setActiveTab('profile');
                        setMeDropdownOpen(false);
                      }}
                      className="w-full mt-1 py-1 px-3 text-center text-xs font-semibold text-[#0a66c2] border border-[#0a66c2] rounded-full hover:bg-blue-50 transition-colors"
                    >
                      View Profile
                    </button>
                  </div>

                  <div className="border-t border-gray-100 py-1">
                    <div className="px-4 py-1 text-xs font-bold text-gray-900">Account</div>
                    <div className="px-4 py-1.5 text-xs text-gray-600 hover:bg-gray-50 cursor-pointer flex items-center justify-between">
                      <span>Premium Subscription</span>
                      <span className="text-[10px] bg-amber-100 text-amber-800 font-bold px-1.5 py-0.5 rounded">Active</span>
                    </div>
                    <div className="px-4 py-1.5 text-xs text-gray-600 hover:bg-gray-50 cursor-pointer">
                      Settings & Privacy
                    </div>
                    <div className="px-4 py-1.5 text-xs text-gray-600 hover:bg-gray-50 cursor-pointer">
                      Help & Support
                    </div>
                  </div>

                  <div className="border-t border-gray-100 py-1">
                    <div className="px-4 py-1 text-xs font-bold text-gray-900">Manage</div>
                    <div 
                      onClick={() => {
                        setActiveTab('jobs');
                        setMeDropdownOpen(false);
                      }}
                      className="px-4 py-1.5 text-xs text-gray-600 hover:bg-gray-50 cursor-pointer flex items-center gap-2"
                    >
                      <BriefcaseBusiness className="w-3.5 h-3.5 text-gray-500" />
                      <span>Posts & Activity</span>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Quick Actions: Start a Post & Post a Job */}
            <div className="hidden md:flex items-center gap-2 pl-3 border-l border-gray-200">
              <button
                onClick={onOpenCreatePostModal}
                className="flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-bold text-white bg-[#0a66c2] hover:bg-[#004182] rounded-full transition-all shadow-xs"
                title="Create a new post"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Post</span>
              </button>

              <button
                onClick={onOpenPostJobModal}
                className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-[#0a66c2] hover:bg-blue-50 border border-blue-200 rounded-full transition-all"
                title="Post a job vacancy"
              >
                <PlusSquare className="w-3.5 h-3.5" />
                <span>Job</span>
              </button>
            </div>

          </nav>
        </div>
      </div>
    </header>
  );
};

