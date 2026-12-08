import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Info, Plus, Check, ChevronDown, ChevronUp, Sparkles } from 'lucide-react';

export const RightSidebar: React.FC = () => {
  const { networkUsers, connectUser, viewUserProfile } = useApp();
  const [showAllNews, setShowAllNews] = useState(false);
  const [followedIds, setFollowedIds] = useState<string[]>([]);

  const toggleFollow = (id: string) => {
    setFollowedIds(prev => 
      prev.includes(id) ? prev.filter(item => item !== id) : [...prev, id]
    );
  };

  const newsItems = [
    { title: 'AI agent orchestration goes mainstream', time: '1d ago', readers: '14,892 readers' },
    { title: 'Tech hiring surges across platform & cloud', time: '2d ago', readers: '8,410 readers' },
    { title: 'TypeScript 5.8: What engineers should know', time: '3d ago', readers: '22,410 readers' },
    { title: 'Remote vs Hybrid: Enterprise shifts in 2026', time: '4d ago', readers: '31,029 readers' },
    { title: 'Clean Architecture in Frontend Microservices', time: '5d ago', readers: '12,980 readers' },
    { title: 'Venture capital returns to developer tooling', time: '6d ago', readers: '7,150 readers' },
  ];

  const displayedNews = showAllNews ? newsItems : newsItems.slice(0, 4);

  // Recommendations: non-connected users
  const suggestions = networkUsers.slice(0, 3);

  return (
    <aside className="w-full md:w-72 lg:w-80 space-y-3 shrink-0 hidden lg:block">
      {/* LinkedIn News Box */}
      <div className="bg-white rounded-xl border border-[#e0dfdc] p-4 shadow-sm">
        <div className="flex items-center justify-between pb-2">
          <h3 className="font-bold text-gray-900 text-sm flex items-center gap-1.5">
            <span>LinkedIn News</span>
            <Sparkles className="w-3.5 h-3.5 text-amber-500" />
          </h3>
          <Info className="w-4 h-4 text-gray-400 cursor-pointer" />
        </div>

        <p className="text-xs text-gray-500 font-semibold mb-3">Top stories in tech</p>

        <ul className="space-y-3">
          {displayedNews.map((news, idx) => (
            <li key={idx} className="cursor-pointer group">
              <div className="flex items-start gap-2">
                <span className="w-2 h-2 rounded-full bg-gray-400 group-hover:bg-[#0a66c2] mt-1.5 shrink-0 transition-colors"></span>
                <div>
                  <h4 className="text-xs font-semibold text-gray-800 group-hover:text-[#0a66c2] group-hover:underline transition-colors leading-tight">
                    {news.title}
                  </h4>
                  <p className="text-[11px] text-gray-400 mt-0.5">
                    {news.time} • {news.readers}
                  </p>
                </div>
              </div>
            </li>
          ))}
        </ul>

        <button
          onClick={() => setShowAllNews(!showAllNews)}
          className="mt-3 flex items-center gap-1 text-xs font-semibold text-gray-500 hover:text-black py-1 px-2 rounded hover:bg-gray-100 transition-colors"
        >
          <span>{showAllNews ? 'Show less' : 'Show more'}</span>
          {showAllNews ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
        </button>
      </div>

      {/* Add to your feed (Recommendations) */}
      <div className="bg-white rounded-xl border border-[#e0dfdc] p-4 shadow-sm">
        <div className="flex items-center justify-between pb-3">
          <h3 className="font-bold text-gray-900 text-sm">Add to your feed</h3>
          <Info className="w-4 h-4 text-gray-400" />
        </div>

        <div className="space-y-4">
          {suggestions.map(user => {
            const isFollowed = followedIds.includes(user.id);
            return (
              <div key={user.id} className="flex items-start gap-3">
                <img
                  src={user.avatar}
                  alt={user.name}
                  onClick={() => viewUserProfile(user)}
                  className="w-11 h-11 rounded-full object-cover shrink-0 cursor-pointer hover:opacity-90"
                />
                <div className="flex-1 min-w-0">
                  <h4 
                    onClick={() => viewUserProfile(user)}
                    className="text-xs font-bold text-gray-900 truncate hover:underline hover:text-[#0a66c2] cursor-pointer"
                  >
                    {user.name}
                  </h4>
                  <p className="text-[11px] text-gray-500 line-clamp-2 leading-tight">
                    {user.headline}
                  </p>
                  
                  <button
                    onClick={() => toggleFollow(user.id)}
                    className={`mt-2 flex items-center gap-1.5 px-3 py-1 text-xs font-semibold rounded-full border transition-all ${
                      isFollowed 
                        ? 'bg-gray-100 text-gray-700 border-gray-300' 
                        : 'text-gray-700 border-gray-400 hover:bg-gray-100 hover:border-gray-600'
                    }`}
                  >
                    {isFollowed ? (
                      <>
                        <Check className="w-3.5 h-3.5" />
                        <span>Following</span>
                      </>
                    ) : (
                      <>
                        <Plus className="w-3.5 h-3.5" />
                        <span>Follow</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Footer links */}
      <div className="text-[11px] text-gray-500 text-center px-4 py-2 space-y-2">
        <div className="flex flex-wrap justify-center gap-x-3 gap-y-1">
          <span className="hover:text-[#0a66c2] cursor-pointer">About</span>
          <span className="hover:text-[#0a66c2] cursor-pointer">Accessibility</span>
          <span className="hover:text-[#0a66c2] cursor-pointer">Help Center</span>
          <span className="hover:text-[#0a66c2] cursor-pointer">Privacy & Terms</span>
          <span className="hover:text-[#0a66c2] cursor-pointer">Ad Choices</span>
          <span className="hover:text-[#0a66c2] cursor-pointer">Advertising</span>
        </div>
        <div className="pt-2 flex items-center justify-center gap-1.5 text-gray-700 font-semibold">
          <span className="text-[#0a66c2] font-black">Linked<span className="bg-[#0a66c2] text-white px-1 rounded-sm ml-0.5">in</span></span>
          <span className="font-normal text-gray-400">LinkedIn Corporation © 2026</span>
        </div>
      </div>
    </aside>
  );
};

