import React from 'react';
import { User } from '../../types';
import { X, Mail, Phone, Globe, Calendar, Link2 } from 'lucide-react';

interface ContactInfoModalProps {
  user: User;
  isOpen: boolean;
  onClose: () => void;
}

export const ContactInfoModal: React.FC<ContactInfoModalProps> = ({ user, isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-white rounded-2xl max-w-md w-full shadow-2xl overflow-hidden border border-gray-100">
        
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100">
          <h3 className="font-bold text-gray-900 text-base">{user.name}</h3>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600 p-1.5 rounded-full hover:bg-gray-100">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-4 text-xs">
          
          {/* Profile URL */}
          <div className="flex items-start gap-3">
            <Link2 className="w-5 h-5 text-gray-500 mt-0.5" />
            <div>
              <h5 className="font-bold text-gray-900">LinkedIn Profile</h5>
              <a 
                href="#" 
                onClick={(e) => e.preventDefault()}
                className="text-[#0a66c2] hover:underline break-all"
              >
                https://linkedin.com/in/{user.name.toLowerCase().replace(/\s+/g, '-')}
              </a>
            </div>
          </div>

          {/* Email */}
          <div className="flex items-start gap-3">
            <Mail className="w-5 h-5 text-gray-500 mt-0.5" />
            <div>
              <h5 className="font-bold text-gray-900">Email</h5>
              <p className="text-gray-700">{user.email || `${user.name.toLowerCase().replace(/\s+/g, '.')}@example.com`}</p>
            </div>
          </div>

          {/* Phone */}
          <div className="flex items-start gap-3">
            <Phone className="w-5 h-5 text-gray-500 mt-0.5" />
            <div>
              <h5 className="font-bold text-gray-900">Phone</h5>
              <p className="text-gray-700">{user.phone || '+1 (555) 482-9901'}</p>
            </div>
          </div>

          {/* Website */}
          <div className="flex items-start gap-3">
            <Globe className="w-5 h-5 text-gray-500 mt-0.5" />
            <div>
              <h5 className="font-bold text-gray-900">Website / Portfolio</h5>
              <a 
                href={user.website || '#'} 
                target="_blank" 
                rel="noreferrer"
                className="text-[#0a66c2] hover:underline"
              >
                {user.website || 'https://portfolio.dev'}
              </a>
            </div>
          </div>

          {/* Connected since */}
          <div className="flex items-start gap-3">
            <Calendar className="w-5 h-5 text-gray-500 mt-0.5" />
            <div>
              <h5 className="font-bold text-gray-900">Connected</h5>
              <p className="text-gray-500">Member since 2019</p>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
};

