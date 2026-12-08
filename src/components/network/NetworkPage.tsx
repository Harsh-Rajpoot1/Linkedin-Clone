import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import {
  Users,
  UserCheck,
  UserPlus,
  Check,
  X,
  Search,
  Briefcase,
  Building2,
  Calendar,
  Newspaper,
  Hash,
  MessageSquare,
  MoreVertical
} from 'lucide-react';

export const NetworkPage: React.FC = () => {
  const {
    currentUser,
    networkUsers,
    pendingInvitations,
    acceptInvitation,
    ignoreInvitation,
    connectUser,
    disconnectUser,
    viewUserProfile,
    startConversationWithUser
  } = useApp();

  const [activeNetworkTab, setActiveNetworkTab] = useState<'grow' | 'connections'>('grow');
  const [connectionSearch, setConnectionSearch] = useState('');

  // Active connections
  const activeConnections = networkUsers.filter(u => u.isConnected);
  // Filtered connections in the connections tab
  const filteredConnections = activeConnections.filter(c =>
    c.name.toLowerCase().includes(connectionSearch.toLowerCase()) ||
    c.headline.toLowerCase().includes(connectionSearch.toLowerCase())
  );

  // Suggestions (not connected & not pending)
  const suggestions = networkUsers.filter(u => !u.isConnected);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5">
      <div className="flex flex-col md:flex-row gap-5 items-start">

        {/* Left column: Manage my network sidebar */}
        <aside className="w-full md:w-64 lg:w-72 shrink-0">
          <div className="bg-white rounded-xl border border-[#e0dfdc] p-3.5 shadow-sm space-y-1">
            <h3 className="font-bold text-gray-800 text-sm px-2 py-1 mb-1">
              Manage my network
            </h3>

            <button
              onClick={() => setActiveNetworkTab('connections')}
              className={`w-full flex items-center justify-between px-2.5 py-2 text-xs font-semibold rounded-lg transition-colors ${activeNetworkTab === 'connections' ? 'bg-blue-50 text-[#0a66c2]' : 'text-gray-600 hover:bg-gray-100'
                }`}
            >
              <div className="flex items-center gap-3">
                <Users className="w-4 h-4" />
                <span>Connections</span>
              </div>
              <span className="font-bold">{currentUser.connectionsCount}</span>
            </button>

            <button
              onClick={() => setActiveNetworkTab('grow')}
              className={`w-full flex items-center justify-between px-2.5 py-2 text-xs font-semibold rounded-lg transition-colors ${activeNetworkTab === 'grow' ? 'bg-blue-50 text-[#0a66c2]' : 'text-gray-600 hover:bg-gray-100'
                }`}
            >
              <div className="flex items-center gap-3">
                <UserPlus className="w-4 h-4" />
                <span>Invitations & Grow</span>
              </div>
              {pendingInvitations.length > 0 && (
                <span className="bg-[#cc1016] text-white text-[10px] font-bold px-1.5 py-0.2 rounded-full">
                  {pendingInvitations.length}
                </span>
              )}
            </button>

            <div className="border-t border-gray-100 pt-1 text-gray-600 text-xs">
              <div className="flex items-center justify-between px-2.5 py-2 hover:bg-gray-50 rounded-lg cursor-pointer">
                <div className="flex items-center gap-3"><Building2 className="w-4 h-4 text-gray-400" /><span>Pages</span></div>
                <span className="text-gray-400">18</span>
              </div>
              <div className="flex items-center justify-between px-2.5 py-2 hover:bg-gray-50 rounded-lg cursor-pointer">
                <div className="flex items-center gap-3"><Calendar className="w-4 h-4 text-gray-400" /><span>Events</span></div>
                <span className="text-gray-400">3</span>
              </div>
              <div className="flex items-center justify-between px-2.5 py-2 hover:bg-gray-50 rounded-lg cursor-pointer">
                <div className="flex items-center gap-3"><Newspaper className="w-4 h-4 text-gray-400" /><span>Newsletters</span></div>
                <span className="text-gray-400">7</span>
              </div>
              <div className="flex items-center justify-between px-2.5 py-2 hover:bg-gray-50 rounded-lg cursor-pointer">
                <div className="flex items-center gap-3"><Hash className="w-4 h-4 text-gray-400" /><span>Hashtags</span></div>
                <span className="text-gray-400">12</span>
              </div>
            </div>
          </div>
        </aside>

        {/* Main Column */}
        <main className="flex-1 w-full space-y-4">

          {activeNetworkTab === 'grow' ? (
            <>
              {/* Pending Invitations Box */}
              {pendingInvitations.length > 0 && (
                <div className="bg-white rounded-xl border border-[#e0dfdc] shadow-sm overflow-hidden">
                  <div className="flex items-center justify-between px-4 py-3 border-b border-gray-100 bg-gray-50/50">
                    <h3 className="font-bold text-gray-900 text-sm">
                      Invitations ({pendingInvitations.length})
                    </h3>
                  </div>

                  <div className="divide-y divide-gray-100">
                    {pendingInvitations.map(inv => (
                      <div key={inv.id} className="p-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
                        <div className="flex items-start gap-3">
                          <img
                            src={inv.user.avatar}
                            alt={inv.user.name}
                            onClick={() => viewUserProfile(inv.user)}
                            className="w-14 h-14 rounded-full object-cover shrink-0 cursor-pointer hover:opacity-90 ring-1 ring-gray-200"
                          />
                          <div>
                            <h4
                              onClick={() => viewUserProfile(inv.user)}
                              className="font-bold text-gray-900 text-sm hover:underline hover:text-[#0a66c2] cursor-pointer"
                            >
                              {inv.user.name}
                            </h4>
                            <p className="text-xs text-gray-500 line-clamp-2 leading-tight mt-0.5">
                              {inv.user.headline}
                            </p>
                            {inv.note && (
                              <p className="text-xs text-gray-700 bg-gray-50 p-2 rounded-lg border border-gray-200 mt-2 italic">
                                "{inv.note}"
                              </p>
                            )}
                          </div>
                        </div>

                        {/* Accept / Ignore buttons */}
                        <div className="flex items-center gap-2 self-end sm:self-center shrink-0">
                          <button
                            onClick={() => ignoreInvitation(inv.id)}
                            className="px-3.5 py-1.5 text-xs font-semibold text-gray-600 hover:text-black hover:bg-gray-100 rounded-full transition-colors"
                          >
                            Ignore
                          </button>
                          <button
                            onClick={() => acceptInvitation(inv.id)}
                            className="px-4 py-1.5 text-xs font-semibold text-white bg-[#0a66c2] hover:bg-[#004182] rounded-full transition-all shadow-sm"
                          >
                            Accept
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* People You May Know Grid */}
              <div className="bg-white rounded-xl border border-[#e0dfdc] p-4 shadow-sm">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-bold text-gray-900 text-sm">
                    People you may know based on your profile
                  </h3>
                  <button className="text-xs font-semibold text-[#0a66c2] hover:underline">
                    See all
                  </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                  {suggestions.map(user => (
                    <div
                      key={user.id}
                      className="border border-gray-200 rounded-xl overflow-hidden flex flex-col justify-between hover:shadow-md transition-shadow bg-white text-center"
                    >
                      {/* Banner */}
                      <div className="h-16 w-full relative">
                        <img
                          src={user.coverImage || 'https://images.unsplash.com/photo-1579546929518-9e396f3cc809?w=800&auto=format&fit=crop&q=80'}
                          alt="Banner"
                          className="w-full h-full object-cover"
                        />
                      </div>

                      {/* Content */}
                      <div className="px-3 pb-3 flex-1 flex flex-col items-center">
                        <div className="-mt-8 mb-2">
                          <img
                            src={user.avatar}
                            alt={user.name}
                            onClick={() => viewUserProfile(user)}
                            className="w-16 h-16 rounded-full object-cover border-2 border-white shadow cursor-pointer hover:opacity-90"
                          />
                        </div>

                        <h4
                          onClick={() => viewUserProfile(user)}
                          className="font-bold text-gray-900 text-xs sm:text-sm hover:underline hover:text-[#0a66c2] cursor-pointer line-clamp-1"
                        >
                          {user.name}
                        </h4>
                        <p className="text-[11px] text-gray-500 line-clamp-2 mt-0.5 leading-tight h-7">
                          {user.headline}
                        </p>

                        <div className="text-[10px] text-gray-400 mt-2 mb-3">
                          {user.mutualConnections ? `${user.mutualConnections} mutual connections` : 'Based on your industry'}
                        </div>

                        {/* Connect Button */}
                        <div className="w-full mt-auto">
                          {user.isPending ? (
                            <button
                              disabled
                              className="w-full py-1 text-xs font-semibold rounded-full border border-gray-300 text-gray-500 bg-gray-50 flex items-center justify-center gap-1"
                            >
                              <Check className="w-3.5 h-3.5" />
                              <span>Pending</span>
                            </button>
                          ) : (
                            <button
                              onClick={() => connectUser(user.id)}
                              className="w-full py-1 text-xs font-semibold rounded-full border border-[#0a66c2] text-[#0a66c2] hover:bg-blue-50 transition-colors flex items-center justify-center gap-1"
                            >
                              <UserPlus className="w-3.5 h-3.5" />
                              <span>Connect</span>
                            </button>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </>
          ) : (
            /* Connections Tab View */
            <div className="bg-white rounded-xl border border-[#e0dfdc] shadow-sm overflow-hidden">
              <div className="p-4 border-b border-gray-100 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <h3 className="font-bold text-gray-900 text-base">
                    {activeConnections.length} Connections
                  </h3>
                  <p className="text-xs text-gray-500">People currently in your professional network</p>
                </div>

                <div className="relative">
                  <Search className="w-4 h-4 text-gray-400 absolute left-3 top-2.5" />
                  <input
                    type="text"
                    placeholder="Search connections..."
                    value={connectionSearch}
                    onChange={(e) => setConnectionSearch(e.target.value)}
                    className="pl-9 pr-3 py-1.5 text-xs border border-gray-300 rounded-full focus:outline-none focus:border-[#0a66c2] w-full sm:w-60"
                  />
                </div>
              </div>

              <div className="divide-y divide-gray-100">
                {filteredConnections.length === 0 ? (
                  <div className="p-10 text-center text-sm text-gray-400">
                    No connections found matching your search.
                  </div>
                ) : (
                  filteredConnections.map(user => (
                    <div key={user.id} className="p-4 flex items-center justify-between gap-3 hover:bg-gray-50 transition-colors">
                      <div className="flex items-center gap-3">
                        <img
                          src={user.avatar}
                          alt={user.name}
                          onClick={() => viewUserProfile(user)}
                          className="w-12 h-12 rounded-full object-cover cursor-pointer hover:opacity-90"
                        />
                        <div>
                          <h4
                            onClick={() => viewUserProfile(user)}
                            className="font-bold text-gray-900 text-sm hover:underline hover:text-[#0a66c2] cursor-pointer"
                          >
                            {user.name}
                          </h4>
                          <p className="text-xs text-gray-500 line-clamp-1">{user.headline}</p>
                          <span className="text-[10px] text-gray-400">Connected 2 months ago</span>
                        </div>
                      </div>

                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => startConversationWithUser(user)}
                          className="px-3.5 py-1 text-xs font-semibold text-[#0a66c2] border border-[#0a66c2] rounded-full hover:bg-blue-50 transition-colors flex items-center gap-1"
                        >
                          <MessageSquare className="w-3.5 h-3.5" />
                          <span>Message</span>
                        </button>
                        <button
                          onClick={() => disconnectUser(user.id)}
                          className="text-xs text-gray-400 hover:text-red-500 p-1.5"
                          title="Remove connection"
                        >
                          <X className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          )}

        </main>
      </div>
    </div>
  );
};

