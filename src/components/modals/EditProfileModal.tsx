import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { X, Camera, Sparkles } from 'lucide-react';

interface EditProfileModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const EditProfileModal: React.FC<EditProfileModalProps> = ({ isOpen, onClose }) => {
  const { currentUser, updateProfile } = useApp();

  const [name, setName] = useState(currentUser.name);
  const [headline, setHeadline] = useState(currentUser.headline);
  const [location, setLocation] = useState(currentUser.location);
  const [about, setAbout] = useState(currentUser.about);
  const [avatar, setAvatar] = useState(currentUser.avatar);
  const [coverImage, setCoverImage] = useState(currentUser.coverImage);
  const [isOpenToWork, setIsOpenToWork] = useState(currentUser.isOpenToWork);
  const [isHiring, setIsHiring] = useState(currentUser.isHiring);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    updateProfile({
      name: name.trim(),
      headline: headline.trim(),
      location: location.trim(),
      about: about.trim(),
      avatar: avatar.trim(),
      coverImage: coverImage.trim(),
      isOpenToWork,
      isHiring
    });
    onClose();
  };

  const avatarPresets = [
    'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=500&auto=format&fit=crop&q=80',
    'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=500&auto=format&fit=crop&q=80',
    'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=500&auto=format&fit=crop&q=80',
    'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=500&auto=format&fit=crop&q=80'
  ];

  const coverPresets = [
    'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=1200&auto=format&fit=crop&q=80',
    'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=1200&auto=format&fit=crop&q=80',
    'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=1200&auto=format&fit=crop&q=80'
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-white rounded-2xl max-w-xl w-full shadow-2xl overflow-hidden border border-gray-100 flex flex-col max-h-[90vh]">
        
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100">
          <h3 className="font-bold text-gray-900 text-base">Edit intro</h3>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600 p-1.5 rounded-full hover:bg-gray-100">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="p-6 overflow-y-auto space-y-4 text-xs">
          
          {/* Avatar & Cover Images Preview */}
          <div className="space-y-2">
            <label className="font-semibold text-gray-700 block">Avatar Photo</label>
            <div className="flex items-center gap-3">
              <img src={avatar} alt="Avatar" className="w-14 h-14 rounded-full object-cover ring-2 ring-gray-200" />
              <div className="flex-1 space-y-1">
                <input
                  type="url"
                  placeholder="Paste avatar image URL..."
                  value={avatar}
                  onChange={(e) => setAvatar(e.target.value)}
                  className="w-full px-3 py-1.5 border border-gray-300 rounded-lg text-xs"
                />
                <div className="flex gap-2">
                  {avatarPresets.map((p, idx) => (
                    <img
                      key={idx}
                      src={p}
                      alt="Preset"
                      onClick={() => setAvatar(p)}
                      className="w-7 h-7 rounded-full object-cover cursor-pointer hover:ring-2 hover:ring-[#0a66c2]"
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-2">
            <label className="font-semibold text-gray-700 block">Cover Banner</label>
            <div className="h-16 w-full rounded-lg overflow-hidden border border-gray-200">
              <img src={coverImage} alt="Cover preview" className="w-full h-full object-cover" />
            </div>
            <div className="flex gap-2">
              {coverPresets.map((cp, idx) => (
                <img
                  key={idx}
                  src={cp}
                  alt="Cover preset"
                  onClick={() => setCoverImage(cp)}
                  className="w-14 h-8 rounded object-cover cursor-pointer hover:ring-2 hover:ring-[#0a66c2]"
                />
              ))}
            </div>
          </div>

          <div>
            <label className="font-semibold text-gray-700 block mb-1">Full Name *</label>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full px-3 py-2 text-xs border border-gray-300 rounded-lg focus:outline-none focus:border-[#0a66c2]"
            />
          </div>

          <div>
            <label className="font-semibold text-gray-700 block mb-1">Headline *</label>
            <textarea
              rows={2}
              required
              value={headline}
              onChange={(e) => setHeadline(e.target.value)}
              className="w-full px-3 py-2 text-xs border border-gray-300 rounded-lg focus:outline-none focus:border-[#0a66c2] resize-none"
            />
          </div>

          <div>
            <label className="font-semibold text-gray-700 block mb-1">Location *</label>
            <input
              type="text"
              required
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              className="w-full px-3 py-2 text-xs border border-gray-300 rounded-lg focus:outline-none focus:border-[#0a66c2]"
            />
          </div>

          <div>
            <label className="font-semibold text-gray-700 block mb-1">About / Summary</label>
            <textarea
              rows={4}
              value={about}
              onChange={(e) => setAbout(e.target.value)}
              className="w-full px-3 py-2 text-xs border border-gray-300 rounded-lg focus:outline-none focus:border-[#0a66c2] resize-none"
            />
          </div>

          {/* Badges toggles */}
          <div className="p-3 bg-gray-50 rounded-xl space-y-2.5 border border-gray-200">
            <div className="flex items-center justify-between">
              <div>
                <span className="font-semibold text-gray-800 block">Open to Work frame</span>
                <span className="text-[11px] text-gray-500">Show recruiters you are looking for new roles</span>
              </div>
              <input
                type="checkbox"
                checked={isOpenToWork}
                onChange={(e) => setIsOpenToWork(e.target.checked)}
                className="w-4 h-4 text-[#0a66c2] rounded"
              />
            </div>

            <div className="flex items-center justify-between border-t border-gray-200 pt-2">
              <div>
                <span className="font-semibold text-gray-800 block">Hiring badge</span>
                <span className="text-[11px] text-gray-500">Show your network that you are actively recruiting</span>
              </div>
              <input
                type="checkbox"
                checked={isHiring}
                onChange={(e) => setIsHiring(e.target.checked)}
                className="w-4 h-4 text-[#0a66c2] rounded"
              />
            </div>
          </div>

          {/* Footer Submit */}
          <div className="flex items-center justify-end gap-2 pt-3 border-t border-gray-100">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-xs font-semibold text-gray-600 hover:bg-gray-100 rounded-full"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-6 py-2 text-xs font-semibold text-white bg-[#0a66c2] hover:bg-[#004182] rounded-full transition-all shadow-sm"
            >
              Save Changes
            </button>
          </div>

        </form>

      </div>
    </div>
  );
};

