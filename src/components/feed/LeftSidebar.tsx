import React from 'react';
import { useApp } from '../../context/AppContext';
import { Bookmark, Hash, Users, Award, ShieldCheck } from 'lucide-react';

export const LeftSidebar: React.FC = () => {
  const { currentUser, setActiveTab, setViewingUser, toggleOpenToWork } = useApp();

  return (
    <aside className="w-full md:w-60 lg:w-64 space-y-2 shrink-0">
      {/* Profile Card */}
      <div className="bg-white rounded-xl border border-[#e0dfdc] overflow-hidden shadow-sm">
        {/* Cover banner */}
        <div className="h-16 w-full relative">
          <img 
            src={currentUser.coverImage} 
            alt="Cover" 
            className="w-full h-full object-cover" 
          />
        </div>

        {/* Profile Details */}
        <div className="px-4 pb-4 pt-0 text-center relative border-b border-gray-100">
          <div className="relative -mt-9 mb-2 inline-block">
            <img
              src={currentUser.avatar}
              alt={currentUser.name}
              className={`w-18 h-18 rounded-full object-cover border-2 border-white shadow-md mx-auto cursor-pointer ${
                currentUser.isOpenToWork ? 'ring-2 ring-emerald-500' : ''
              }`}
              onClick={() => {
                setViewingUser(null);
                setActiveTab('profile');
              }}
            />
          </div>

          <h3 
            onClick={() => {
              setViewingUser(null);
              setActiveTab('profile');
            }}
            className="font-bold text-gray-900 hover:underline cursor-pointer text-base leading-snug"
          >
            {currentUser.name}
          </h3>
          <p className="text-xs text-gray-500 line-clamp-2 mt-1 leading-relaxed">
            {currentUser.headline}
          </p>

          {/* Open to Work Toggle pill */}
          <div className="mt-3">
            <button
              onClick={toggleOpenToWork}
              className={`text-[11px] font-semibold px-2.5 py-1 rounded-full border transition-all ${
                currentUser.isOpenToWork 
                  ? 'bg-emerald-50 text-emerald-700 border-emerald-300 hover:bg-emerald-100'
                  : 'bg-gray-50 text-gray-600 border-gray-200 hover:bg-gray-100'
              }`}
            >
              {currentUser.isOpenToWork ? '✓ Open to Work Active' : '+ Add Open to Work'}
            </button>
          </div>
        </div>

        {/* Analytics stats */}
        <div className="py-2 text-xs border-b border-gray-100 divide-y divide-gray-50">
          <div 
            onClick={() => {
              setViewingUser(null);
              setActiveTab('profile');
            }}
            className="px-4 py-2 hover:bg-gray-50 cursor-pointer flex justify-between items-center text-gray-500"
          >
            <div>
              <span className="block font-medium">Profile viewers</span>
              <span className="text-[10px] text-gray-400">Past 90 days</span>
            </div>
            <span className="font-bold text-[#0a66c2] text-sm">142</span>
          </div>

          <div 
            onClick={() => {
              setViewingUser(null);
              setActiveTab('profile');
            }}
            className="px-4 py-2 hover:bg-gray-50 cursor-pointer flex justify-between items-center text-gray-500"
          >
            <div>
              <span className="block font-medium">Post impressions</span>
              <span className="text-[10px] text-gray-400">Past 7 days</span>
            </div>
            <span className="font-bold text-[#0a66c2] text-sm">2,840</span>
          </div>
        </div>

        {/* Premium feature teaser */}
        <div className="p-3 text-xs border-b border-gray-100 bg-amber-50/40">
          <p className="text-[11px] text-gray-500">Achieve your goals faster</p>
          <div className="flex items-center gap-1.5 mt-1 text-gray-900 font-semibold cursor-pointer hover:text-[#0a66c2]">
            <Award className="w-4 h-4 text-amber-600 shrink-0" />
            <span className="underline decoration-amber-400">Try Premium for ₹0</span>
          </div>
        </div>

        {/* Saved items shortcut */}
        <div 
          onClick={() => setActiveTab('feed')}
          className="p-3 hover:bg-gray-50 cursor-pointer flex items-center gap-2 text-xs font-semibold text-gray-700"
        >
          <Bookmark className="w-4 h-4 text-gray-500" />
          <span>Saved items</span>
        </div>
      </div>

      {/* Community / Hashtags / Groups Box */}
      <div className="bg-white rounded-xl border border-[#e0dfdc] p-3 shadow-sm text-xs space-y-3 hidden md:block">
        <div>
          <span className="font-bold text-gray-800 text-[11px] uppercase tracking-wider">Recent</span>
          <div className="mt-2 space-y-1.5">
            {['#reactjs', '#typescript', '#cloudarchitecture', '#frontend', '#nextjs'].map(tag => (
              <div key={tag} className="flex items-center gap-2 text-gray-600 hover:text-[#0a66c2] cursor-pointer">
                <Hash className="w-3.5 h-3.5 text-gray-400" />
                <span className="font-medium">{tag.slice(1)}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="border-t border-gray-100 pt-2">
          <span className="font-bold text-[#0a66c2] hover:underline cursor-pointer block">Groups</span>
          <span className="font-bold text-[#0a66c2] hover:underline cursor-pointer block mt-1">Events</span>
          <span className="font-bold text-[#0a66c2] hover:underline cursor-pointer block mt-1">Followed Hashtags</span>
        </div>
      </div>
    </aside>
  );
};

