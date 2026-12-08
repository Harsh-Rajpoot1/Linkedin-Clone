import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Image, Video, BarChart2, Newspaper, PartyPopper } from 'lucide-react';
import { CreatePostModal } from '../modals/CreatePostModal';

export const CreatePostBox: React.FC = () => {
  const { currentUser, setViewingUser, setActiveTab } = useApp();
  const [modalOpen, setModalOpen] = useState(false);
  const [modalInitialType, setModalInitialType] = useState<'text' | 'image' | 'video' | 'poll' | 'celebrate' | 'article'>('text');

  const openWith = (type: 'text' | 'image' | 'video' | 'poll' | 'celebrate' | 'article') => {
    setModalInitialType(type);
    setModalOpen(true);
  };

  return (
    <>
      <div className="bg-white rounded-xl border border-[#e0dfdc] p-3.5 shadow-sm">
        <div className="flex items-center gap-3">
          <img
            src={currentUser.avatar}
            alt={currentUser.name}
            onClick={() => {
              setViewingUser(null);
              setActiveTab('profile');
            }}
            className="w-12 h-12 rounded-full object-cover cursor-pointer hover:opacity-90 shrink-0 ring-1 ring-gray-200"
          />

          <button
            onClick={() => openWith('text')}
            className="flex-1 text-left px-4 py-3 rounded-full border border-gray-300 hover:bg-gray-100 transition-colors text-xs sm:text-sm font-medium text-gray-500 hover:text-gray-800"
          >
            Start a post, try writing with AI...
          </button>
        </div>

        {/* Action icons row */}
        <div className="flex items-center justify-between mt-3 pt-2 border-t border-gray-100 px-1 sm:px-3">
          <button
            onClick={() => openWith('image')}
            className="flex items-center gap-1.5 py-2 px-2 rounded-lg hover:bg-gray-100 text-gray-600 transition-colors text-xs font-semibold"
          >
            <Image className="w-5 h-5 text-blue-500" />
            <span className="hidden sm:inline">Media</span>
          </button>

          <button
            onClick={() => openWith('video')}
            className="flex items-center gap-1.5 py-2 px-2 rounded-lg hover:bg-gray-100 text-gray-600 transition-colors text-xs font-semibold"
          >
            <Video className="w-5 h-5 text-emerald-600" />
            <span className="hidden sm:inline">Video</span>
          </button>

          <button
            onClick={() => openWith('poll')}
            className="flex items-center gap-1.5 py-2 px-2 rounded-lg hover:bg-gray-100 text-gray-600 transition-colors text-xs font-semibold"
          >
            <BarChart2 className="w-5 h-5 text-amber-500" />
            <span className="hidden sm:inline">Poll</span>
          </button>

          <button
            onClick={() => openWith('celebrate')}
            className="flex items-center gap-1.5 py-2 px-2 rounded-lg hover:bg-gray-100 text-gray-600 transition-colors text-xs font-semibold"
          >
            <PartyPopper className="w-5 h-5 text-purple-600" />
            <span className="hidden sm:inline">Celebrate</span>
          </button>

          <button
            onClick={() => openWith('article')}
            className="flex items-center gap-1.5 py-2 px-2 rounded-lg hover:bg-gray-100 text-gray-600 transition-colors text-xs font-semibold"
          >
            <Newspaper className="w-5 h-5 text-orange-500" />
            <span className="hidden sm:inline">Write article</span>
          </button>
        </div>
      </div>

      <CreatePostModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        initialType={modalInitialType}
      />
    </>
  );
};
