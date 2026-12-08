import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { X, Briefcase, Building, MapPin, DollarSign, Plus } from 'lucide-react';

interface PostJobModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const PostJobModal: React.FC<PostJobModalProps> = ({ isOpen, onClose }) => {
  const { postJob, currentUser } = useApp();

  const [title, setTitle] = useState('');
  const [company, setCompany] = useState('TechFlow Solutions');
  const [location, setLocation] = useState('San Francisco, CA (or Remote)');
  const [workplaceType, setWorkplaceType] = useState<'On-site' | 'Hybrid' | 'Remote'>('Remote');
  const [jobType, setJobType] = useState<'Full-time' | 'Part-time' | 'Contract' | 'Internship'>('Full-time');
  const [salary, setSalary] = useState('$160,000 - $210,000 • Equity & 401(k)');
  const [description, setDescription] = useState('');
  const [requirementsInput, setRequirementsInput] = useState('');
  const [skillsInput, setSkillsInput] = useState('');

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const requirements = requirementsInput
      .split('\n')
      .map(r => r.trim())
      .filter(r => r.length > 0);

    const skillsRequired = skillsInput
      .split(',')
      .map(s => s.trim())
      .filter(s => s.length > 0);

    postJob({
      title: title.trim(),
      company: company.trim(),
      companyLogo: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=100&auto=format&fit=crop&q=80',
      location: location.trim(),
      workplaceType,
      jobType,
      salary: salary.trim(),
      description: description.trim(),
      requirements: requirements.length > 0 ? requirements : ['Experience in related software engineering disciplines.'],
      skillsRequired: skillsRequired.length > 0 ? skillsRequired : ['React', 'TypeScript', 'Engineering']
    });

    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-white rounded-2xl max-w-xl w-full shadow-2xl overflow-hidden border border-gray-100 flex flex-col max-h-[90vh]">
        
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-lg bg-blue-50 text-[#0a66c2] flex items-center justify-center">
              <Briefcase className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-bold text-gray-900 text-sm">Post a Job for Free</h3>
              <p className="text-xs text-gray-500">Reach millions of qualified professionals</p>
            </div>
          </div>

          <button onClick={onClose} className="text-gray-400 hover:text-gray-600 p-1.5 rounded-full hover:bg-gray-100">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="p-6 overflow-y-auto space-y-4 text-xs">
          
          <div>
            <label className="font-semibold text-gray-700 block mb-1">Job title *</label>
            <input
              type="text"
              required
              placeholder="e.g. Senior Frontend Engineer"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full px-3 py-2 text-xs border border-gray-300 rounded-lg focus:outline-none focus:border-[#0a66c2]"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="font-semibold text-gray-700 block mb-1">Company name *</label>
              <input
                type="text"
                required
                value={company}
                onChange={(e) => setCompany(e.target.value)}
                className="w-full px-3 py-2 text-xs border border-gray-300 rounded-lg focus:outline-none focus:border-[#0a66c2]"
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
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="font-semibold text-gray-700 block mb-1">Workplace type</label>
              <select
                value={workplaceType}
                onChange={(e) => setWorkplaceType(e.target.value as any)}
                className="w-full px-3 py-2 text-xs border border-gray-300 rounded-lg bg-white focus:outline-none"
              >
                <option value="Remote">Remote</option>
                <option value="Hybrid">Hybrid</option>
                <option value="On-site">On-site</option>
              </select>
            </div>
            <div>
              <label className="font-semibold text-gray-700 block mb-1">Job type</label>
              <select
                value={jobType}
                onChange={(e) => setJobType(e.target.value as any)}
                className="w-full px-3 py-2 text-xs border border-gray-300 rounded-lg bg-white focus:outline-none"
              >
                <option value="Full-time">Full-time</option>
                <option value="Part-time">Part-time</option>
                <option value="Contract">Contract</option>
                <option value="Internship">Internship</option>
              </select>
            </div>
          </div>

          <div>
            <label className="font-semibold text-gray-700 block mb-1">Salary Range & Compensation</label>
            <input
              type="text"
              placeholder="e.g. $140,000 - $185,000 + Equity"
              value={salary}
              onChange={(e) => setSalary(e.target.value)}
              className="w-full px-3 py-2 text-xs border border-gray-300 rounded-lg focus:outline-none focus:border-[#0a66c2]"
            />
          </div>

          <div>
            <label className="font-semibold text-gray-700 block mb-1">Job description *</label>
            <textarea
              rows={4}
              required
              placeholder="Describe the mission, key responsibilities, and team culture..."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full px-3 py-2 text-xs border border-gray-300 rounded-lg focus:outline-none focus:border-[#0a66c2] resize-none"
            />
          </div>

          <div>
            <label className="font-semibold text-gray-700 block mb-1">Key requirements (one per line)</label>
            <textarea
              rows={3}
              placeholder="4+ years experience in React/Node.js&#10;Experience scaling microservices&#10;Strong communication skills"
              value={requirementsInput}
              onChange={(e) => setRequirementsInput(e.target.value)}
              className="w-full px-3 py-2 text-xs border border-gray-300 rounded-lg focus:outline-none focus:border-[#0a66c2] resize-none"
            />
          </div>

          <div>
            <label className="font-semibold text-gray-700 block mb-1">Skills needed (comma separated)</label>
            <input
              type="text"
              placeholder="React, TypeScript, AWS, Node.js, GraphQL"
              value={skillsInput}
              onChange={(e) => setSkillsInput(e.target.value)}
              className="w-full px-3 py-2 text-xs border border-gray-300 rounded-lg focus:outline-none focus:border-[#0a66c2]"
            />
          </div>

          {/* Footer actions */}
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
              Publish Job
            </button>
          </div>

        </form>

      </div>
    </div>
  );
};

