import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { User, Skill } from '../../types';
import {
  Camera,
  Edit3,
  MapPin,
  Building2,
  GraduationCap,
  Mail,
  Eye,
  TrendingUp,
  Search,
  Plus,
  Check,
  ThumbsUp,
  ExternalLink,
  MessageSquare,
  UserPlus,
  Share2,
  ShieldCheck,
  Award
} from 'lucide-react';
import { EditProfileModal } from '../modals/EditProfileModal';
import { ContactInfoModal } from '../modals/ContactInfoModal';
import { AddExperienceModal } from '../modals/AddExperienceModal';

export const ProfilePage: React.FC = () => {
  const {
    currentUser,
    viewingUser,
    setViewingUser,
    connectUser,
    endorseSkill,
    addSkill,
    startConversationWithUser,
    showToast
  } = useApp();

  const user = viewingUser || currentUser;
  const isMe = user.id === currentUser.id;

  const [isEditProfileOpen, setIsEditProfileOpen] = useState(false);
  const [isContactInfoOpen, setIsContactInfoOpen] = useState(false);
  const [isAddExpOpen, setIsAddExpOpen] = useState(false);
  const [newSkillName, setNewSkillName] = useState('');
  const [showSkillInput, setShowSkillInput] = useState(false);

  const handleAddSkillSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newSkillName.trim()) return;
    addSkill(newSkillName.trim());
    setNewSkillName('');
    setShowSkillInput(false);
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-5 space-y-4">

      {/* Top Banner Card */}
      <div className="bg-white rounded-xl border border-[#e0dfdc] shadow-sm overflow-hidden">
        {/* Cover Image */}
        <div className="h-44 sm:h-56 w-full relative">
          <img
            src={user.coverImage}
            alt="Cover"
            className="w-full h-full object-cover"
          />
          {isMe && (
            <button
              onClick={() => setIsEditProfileOpen(true)}
              className="absolute top-4 right-4 p-2 bg-white/90 hover:bg-white text-gray-700 rounded-full shadow-md transition-colors"
              title="Edit cover photo"
            >
              <Camera className="w-4 h-4" />
            </button>
          )}
        </div>

        {/* Profile Intro Info */}
        <div className="px-6 pb-6 pt-0 relative">

          {/* Avatar & Edit Action */}
          <div className="flex justify-between items-end -mt-16 sm:-mt-20 mb-3">
            <div className="relative">
              <img
                src={user.avatar}
                alt={user.name}
                className={`w-28 h-28 sm:w-36 sm:h-36 rounded-full object-cover border-4 border-white shadow-lg bg-white ${user.isOpenToWork ? 'ring-4 ring-emerald-500' : user.isHiring ? 'ring-4 ring-purple-600' : ''
                  }`}
              />
              {user.isOpenToWork && (
                <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 bg-emerald-600 text-white text-[10px] font-extrabold px-2.5 py-0.5 rounded-full border border-white whitespace-nowrap shadow">
                  #OPENTOWORK
                </div>
              )}
              {user.isHiring && (
                <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 bg-purple-600 text-white text-[10px] font-extrabold px-2.5 py-0.5 rounded-full border border-white whitespace-nowrap shadow">
                  #HIRING
                </div>
              )}
            </div>

            {isMe && (
              <button
                onClick={() => setIsEditProfileOpen(true)}
                className="p-2 text-gray-500 hover:text-black hover:bg-gray-100 rounded-full transition-colors"
                title="Edit profile"
              >
                <Edit3 className="w-5 h-5" />
              </button>
            )}
          </div>

          {/* Name & Headline */}
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <h1 className="text-xl sm:text-2xl font-bold text-gray-900">{user.name}</h1>
              <span title="Identity verified">
                <ShieldCheck className="w-5 h-5 text-[#0a66c2]" />
              </span>
            </div>

            <p className="text-sm sm:text-base text-gray-700 leading-snug">
              {user.headline}
            </p>

            <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-gray-500 pt-1">
              <span className="flex items-center gap-1">
                <MapPin className="w-3.5 h-3.5 text-gray-400" />
                <span>{user.location}</span>
              </span>
              <span>•</span>
              <button
                onClick={() => setIsContactInfoOpen(true)}
                className="font-bold text-[#0a66c2] hover:underline cursor-pointer"
              >
                Contact info
              </button>
            </div>

            <div className="text-xs text-gray-500 pt-1 font-semibold flex items-center gap-3">
              <span className="text-[#0a66c2] hover:underline cursor-pointer">
                {user.connectionsCount}+ connections
              </span>
              <span>•</span>
              <span>{user.followersCount.toLocaleString()} followers</span>
            </div>
          </div>

          {/* Action Buttons Row */}
          <div className="flex flex-wrap items-center gap-2 mt-4 pt-2">
            {isMe ? (
              <>
                <button
                  onClick={() => setIsEditProfileOpen(true)}
                  className="px-5 py-1.5 rounded-full text-xs font-semibold text-white bg-[#0a66c2] hover:bg-[#004182] transition-colors shadow-sm"
                >
                  Open to
                </button>
                <button
                  onClick={() => setIsAddExpOpen(true)}
                  className="px-5 py-1.5 rounded-full text-xs font-semibold text-[#0a66c2] border border-[#0a66c2] hover:bg-blue-50 transition-colors"
                >
                  Add Experience
                </button>
                <button
                  onClick={() => setIsEditProfileOpen(true)}
                  className="px-5 py-1.5 rounded-full text-xs font-semibold text-gray-600 border border-gray-400 hover:bg-gray-100 transition-colors"
                >
                  Edit Profile
                </button>
              </>
            ) : (
              <>
                {user.isConnected ? (
                  <button
                    onClick={() => startConversationWithUser(user)}
                    className="flex items-center gap-1.5 px-5 py-1.5 rounded-full text-xs font-semibold text-white bg-[#0a66c2] hover:bg-[#004182] transition-colors shadow-sm"
                  >
                    <MessageSquare className="w-4 h-4" />
                    <span>Message</span>
                  </button>
                ) : user.isPending ? (
                  <button
                    disabled
                    className="flex items-center gap-1.5 px-5 py-1.5 rounded-full text-xs font-semibold text-gray-500 bg-gray-100 border border-gray-300"
                  >
                    <Check className="w-4 h-4" />
                    <span>Pending</span>
                  </button>
                ) : (
                  <button
                    onClick={() => connectUser(user.id)}
                    className="flex items-center gap-1.5 px-5 py-1.5 rounded-full text-xs font-semibold text-white bg-[#0a66c2] hover:bg-[#004182] transition-colors shadow-sm"
                  >
                    <UserPlus className="w-4 h-4" />
                    <span>Connect</span>
                  </button>
                )}

                <button
                  onClick={() => startConversationWithUser(user)}
                  className="px-5 py-1.5 rounded-full text-xs font-semibold text-[#0a66c2] border border-[#0a66c2] hover:bg-blue-50 transition-colors"
                >
                  Message
                </button>

                <button
                  onClick={() => {
                    navigator.clipboard?.writeText(window.location.href);
                    showToast('Profile link copied', 'success');
                  }}
                  className="p-1.5 rounded-full text-gray-600 border border-gray-400 hover:bg-gray-100 transition-colors"
                  title="Share profile"
                >
                  <Share2 className="w-4 h-4" />
                </button>
              </>
            )}
          </div>

        </div>
      </div>

      {/* Analytics Card (Only visible to profile owner) */}
      {isMe && (
        <div className="bg-white rounded-xl border border-[#e0dfdc] p-5 shadow-sm space-y-3">
          <div>
            <h3 className="font-bold text-gray-900 text-base">Analytics</h3>
            <p className="text-xs text-gray-500 flex items-center gap-1">
              <Eye className="w-3.5 h-3.5" />
              <span>Private to you</span>
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-1">
            <div className="p-3 bg-gray-50/70 rounded-xl hover:bg-gray-100/70 transition-colors cursor-pointer">
              <div className="flex items-center gap-2 text-gray-700">
                <Eye className="w-4 h-4 text-[#0a66c2]" />
                <span className="font-bold text-lg text-gray-900">142</span>
              </div>
              <p className="text-xs font-semibold text-gray-800 mt-1">profile views</p>
              <p className="text-[11px] text-gray-500">Discover who's viewed your profile.</p>
            </div>

            <div className="p-3 bg-gray-50/70 rounded-xl hover:bg-gray-100/70 transition-colors cursor-pointer">
              <div className="flex items-center gap-2 text-gray-700">
                <TrendingUp className="w-4 h-4 text-emerald-600" />
                <span className="font-bold text-lg text-gray-900">2,840</span>
              </div>
              <p className="text-xs font-semibold text-gray-800 mt-1">post impressions</p>
              <p className="text-[11px] text-gray-500">Check out who's engaging with your posts.</p>
            </div>

            <div className="p-3 bg-gray-50/70 rounded-xl hover:bg-gray-100/70 transition-colors cursor-pointer">
              <div className="flex items-center gap-2 text-gray-700">
                <Search className="w-4 h-4 text-purple-600" />
                <span className="font-bold text-lg text-gray-900">38</span>
              </div>
              <p className="text-xs font-semibold text-gray-800 mt-1">search appearances</p>
              <p className="text-[11px] text-gray-500">See how often you appear in search results.</p>
            </div>
          </div>
        </div>
      )}

      {/* About Section */}
      <div className="bg-white rounded-xl border border-[#e0dfdc] p-6 shadow-sm">
        <div className="flex items-center justify-between mb-3">
          <h3 className="font-bold text-gray-900 text-base">About</h3>
          {isMe && (
            <button
              onClick={() => setIsEditProfileOpen(true)}
              className="text-gray-500 hover:text-black p-1 rounded-full hover:bg-gray-100"
            >
              <Edit3 className="w-4 h-4" />
            </button>
          )}
        </div>
        <p className="text-xs sm:text-sm text-gray-700 leading-relaxed whitespace-pre-line">
          {user.about || 'No summary provided yet.'}
        </p>
      </div>

      {/* Experience Section */}
      <div className="bg-white rounded-xl border border-[#e0dfdc] p-6 shadow-sm">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-bold text-gray-900 text-base">Experience</h3>
          {isMe && (
            <button
              onClick={() => setIsAddExpOpen(true)}
              className="p-1.5 text-gray-500 hover:text-black hover:bg-gray-100 rounded-full transition-colors"
              title="Add experience"
            >
              <Plus className="w-5 h-5" />
            </button>
          )}
        </div>

        <div className="divide-y divide-gray-100 space-y-4">
          {user.experience.length === 0 ? (
            <p className="text-xs text-gray-400 py-2">No experience listed.</p>
          ) : (
            user.experience.map(exp => (
              <div key={exp.id} className="pt-4 first:pt-0 flex items-start gap-3.5">
                <div className="w-12 h-12 rounded bg-gray-100 flex items-center justify-center shrink-0 border border-gray-200">
                  <Building2 className="w-6 h-6 text-gray-500" />
                </div>
                <div>
                  <h4 className="font-bold text-gray-900 text-sm leading-tight">{exp.title}</h4>
                  <p className="text-xs font-semibold text-gray-700 mt-0.5">{exp.company}</p>
                  <p className="text-[11px] text-gray-400 mt-0.5">
                    {exp.startDate} – {exp.current ? 'Present' : exp.endDate} • {exp.location}
                  </p>
                  <p className="text-xs text-gray-600 mt-2 leading-relaxed">
                    {exp.description}
                  </p>
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      {/* Education Section */}
      <div className="bg-white rounded-xl border border-[#e0dfdc] p-6 shadow-sm">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-bold text-gray-900 text-base">Education</h3>
        </div>

        <div className="divide-y divide-gray-100 space-y-4">
          {user.education.length === 0 ? (
            <p className="text-xs text-gray-400 py-2">No education listed.</p>
          ) : (
            user.education.map(edu => (
              <div key={edu.id} className="pt-4 first:pt-0 flex items-start gap-3.5">
                <div className="w-12 h-12 rounded bg-gray-100 flex items-center justify-center shrink-0 border border-gray-200">
                  <GraduationCap className="w-6 h-6 text-gray-500" />
                </div>
                <div>
                  <h4 className="font-bold text-gray-900 text-sm leading-tight">{edu.school}</h4>
                  <p className="text-xs text-gray-700 mt-0.5">{edu.degree}, {edu.fieldOfStudy}</p>
                  <p className="text-[11px] text-gray-400 mt-0.5">{edu.startDate} – {edu.endDate}</p>
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      {/* Skills Section */}
      <div className="bg-white rounded-xl border border-[#e0dfdc] p-6 shadow-sm">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-bold text-gray-900 text-base">Skills</h3>
          {isMe && (
            <button
              onClick={() => setShowSkillInput(!showSkillInput)}
              className="p-1.5 text-gray-500 hover:text-black hover:bg-gray-100 rounded-full transition-colors"
              title="Add skill"
            >
              <Plus className="w-5 h-5" />
            </button>
          )}
        </div>

        {/* Add skill input form */}
        {showSkillInput && isMe && (
          <form onSubmit={handleAddSkillSubmit} className="flex gap-2 mb-4">
            <input
              type="text"
              placeholder="e.g. Docker, GraphQL, Kubernetes"
              value={newSkillName}
              onChange={(e) => setNewSkillName(e.target.value)}
              className="flex-1 px-3 py-1.5 text-xs border border-gray-300 rounded-lg focus:outline-none focus:border-[#0a66c2]"
            />
            <button
              type="submit"
              className="px-4 py-1.5 text-xs font-semibold text-white bg-[#0a66c2] rounded-lg hover:bg-[#004182]"
            >
              Add
            </button>
          </form>
        )}

        <div className="divide-y divide-gray-100">
          {user.skills.map(skill => (
            <div key={skill.id} className="py-3 first:pt-0 flex items-center justify-between">
              <div>
                <h4 className="font-bold text-gray-900 text-xs sm:text-sm">{skill.name}</h4>
                <p className="text-[11px] text-gray-500 mt-0.5">
                  {skill.endorsements} {skill.endorsements === 1 ? 'endorsement' : 'endorsements'}
                </p>
              </div>

              {!isMe && (
                <button
                  onClick={() => endorseSkill(user.id, skill.id)}
                  className={`flex items-center gap-1.5 px-3 py-1 text-xs font-semibold rounded-full border transition-all ${skill.endorsedByCurrentUser
                      ? 'bg-blue-50 text-[#0a66c2] border-[#0a66c2]'
                      : 'text-gray-700 border-gray-400 hover:bg-gray-100'
                    }`}
                >
                  <ThumbsUp className="w-3.5 h-3.5" />
                  <span>{skill.endorsedByCurrentUser ? 'Endorsed' : 'Endorse'}</span>
                </button>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Modals */}
      <EditProfileModal
        isOpen={isEditProfileOpen}
        onClose={() => setIsEditProfileOpen(false)}
      />

      <ContactInfoModal
        user={user}
        isOpen={isContactInfoOpen}
        onClose={() => setIsContactInfoOpen(false)}
      />

      <AddExperienceModal
        isOpen={isAddExpOpen}
        onClose={() => setIsAddExpOpen(false)}
      />

    </div>
  );
};
