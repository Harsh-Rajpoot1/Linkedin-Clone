import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { X, Briefcase } from 'lucide-react';

interface AddExperienceModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const AddExperienceModal: React.FC<AddExperienceModalProps> = ({ isOpen, onClose }) => {
  const { addExperience } = useApp();

  const [title, setTitle] = useState('');
  const [company, setCompany] = useState('');
  const [location, setLocation] = useState('');
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [current, setCurrent] = useState(false);
  const [description, setDescription] = useState('');

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    addExperience({
      title: title.trim(),
      company: company.trim(),
      location: location.trim(),
      startDate: startDate.trim(),
      endDate: current ? undefined : endDate.trim(),
      current,
      description: description.trim(),
      companyLogo: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=100&auto=format&fit=crop&q=80'
    });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-white rounded-2xl max-w-lg w-full shadow-2xl overflow-hidden border border-gray-100 flex flex-col max-h-[90vh]">
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100">
          <h3 className="font-bold text-gray-900 text-base">Add Experience</h3>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600 p-1.5 rounded-full hover:bg-gray-100">
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 overflow-y-auto space-y-4 text-xs">
          <div>
            <label className="font-semibold text-gray-700 block mb-1">Title *</label>
            <input
              type="text"
              required
              placeholder="e.g. Senior Software Engineer"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-[#0a66c2]"
            />
          </div>

          <div>
            <label className="font-semibold text-gray-700 block mb-1">Company name *</label>
            <input
              type="text"
              required
              placeholder="e.g. Google"
              value={company}
              onChange={(e) => setCompany(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-[#0a66c2]"
            />
          </div>

          <div>
            <label className="font-semibold text-gray-700 block mb-1">Location</label>
            <input
              type="text"
              placeholder="e.g. San Francisco, CA"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-[#0a66c2]"
            />
          </div>

          <div className="flex items-center gap-2">
            <input
              type="checkbox"
              id="currentRole"
              checked={current}
              onChange={(e) => setCurrent(e.target.checked)}
              className="w-4 h-4 text-[#0a66c2] rounded"
            />
            <label htmlFor="currentRole" className="font-medium text-gray-700">I am currently working in this role</label>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="font-semibold text-gray-700 block mb-1">Start date *</label>
              <input
                type="text"
                required
                placeholder="e.g. Jan 2021"
                value={startDate}
                onChange={(e) => setStartDate(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-[#0a66c2]"
              />
            </div>
            {!current && (
              <div>
                <label className="font-semibold text-gray-700 block mb-1">End date</label>
                <input
                  type="text"
                  placeholder="e.g. Dec 2023"
                  value={endDate}
                  onChange={(e) => setEndDate(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-[#0a66c2]"
                />
              </div>
            )}
          </div>

          <div>
            <label className="font-semibold text-gray-700 block mb-1">Description</label>
            <textarea
              rows={3}
              placeholder="Summarize your achievements, technologies used, and leadership impact..."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-[#0a66c2] resize-none"
            />
          </div>

          <div className="flex items-center justify-end gap-2 pt-3 border-t border-gray-100">
            <button type="button" onClick={onClose} className="px-4 py-2 text-xs font-semibold text-gray-600 hover:bg-gray-100 rounded-full">
              Cancel
            </button>
            <button type="submit" className="px-6 py-2 text-xs font-semibold text-white bg-[#0a66c2] hover:bg-[#004182] rounded-full">
              Save
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

