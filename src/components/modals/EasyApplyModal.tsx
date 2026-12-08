import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Job } from '../../types';
import { X, CheckCircle2, FileText, Upload, Sparkles } from 'lucide-react';
import confetti from 'canvas-confetti';

interface EasyApplyModalProps {
  job: Job | null;
  isOpen: boolean;
  onClose: () => void;
}

export const EasyApplyModal: React.FC<EasyApplyModalProps> = ({ job, isOpen, onClose }) => {
  const { currentUser, applyToJob } = useApp();
  const [phone, setPhone] = useState(currentUser.phone || '+1 (555) 234-5678');
  const [email, setEmail] = useState(currentUser.email || 'alex.johnson.dev@gmail.com');
  const [resumeName, setResumeName] = useState('Alex_Johnson_Senior_Staff_Resume_2026.pdf');
  const [note, setNote] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  if (!isOpen || !job) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    setTimeout(() => {
      applyToJob(job.id, { resumeName, note });
      setIsSubmitting(false);

      // Trigger celebration confetti
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 }
      });

      onClose();
    }, 600);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-white rounded-2xl max-w-lg w-full shadow-2xl overflow-hidden border border-gray-100 flex flex-col max-h-[90vh]">
        
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100">
          <div className="flex items-center gap-3">
            <img 
              src={job.companyLogo} 
              alt={job.company} 
              className="w-10 h-10 rounded object-cover border border-gray-200" 
            />
            <div>
              <h3 className="font-bold text-gray-900 text-sm">Easy Apply</h3>
              <p className="text-xs text-gray-500">{job.title} at {job.company}</p>
            </div>
          </div>

          <button 
            onClick={onClose} 
            className="text-gray-400 hover:text-gray-600 p-1.5 rounded-full hover:bg-gray-100"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="p-6 overflow-y-auto space-y-4 text-xs">
          
          <div>
            <h4 className="font-bold text-sm text-gray-800 mb-1">Contact info</h4>
            <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl border border-gray-200">
              <img src={currentUser.avatar} alt={currentUser.name} className="w-10 h-10 rounded-full object-cover" />
              <div>
                <p className="font-bold text-gray-900">{currentUser.name}</p>
                <p className="text-[11px] text-gray-500">{currentUser.headline}</p>
                <p className="text-[11px] text-gray-400">{currentUser.location}</p>
              </div>
            </div>
          </div>

          <div>
            <label className="font-semibold text-gray-700 block mb-1">Email address</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="w-full px-3 py-2 text-xs border border-gray-300 rounded-lg focus:outline-none focus:border-[#0a66c2]"
            />
          </div>

          <div>
            <label className="font-semibold text-gray-700 block mb-1">Phone country code & number</label>
            <input
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              required
              className="w-full px-3 py-2 text-xs border border-gray-300 rounded-lg focus:outline-none focus:border-[#0a66c2]"
            />
          </div>

          {/* Resume Selection */}
          <div>
            <label className="font-semibold text-gray-700 block mb-1">Resume</label>
            <div className="flex items-center justify-between p-3 border border-[#0a66c2]/40 bg-blue-50/40 rounded-xl">
              <div className="flex items-center gap-2">
                <FileText className="w-5 h-5 text-[#0a66c2]" />
                <div>
                  <p className="font-semibold text-gray-900">{resumeName}</p>
                  <p className="text-[10px] text-gray-400">PDF • Uploaded 1 week ago</p>
                </div>
              </div>
              <span className="text-[10px] font-bold text-[#0a66c2] bg-blue-100 px-2 py-0.5 rounded">Selected</span>
            </div>
          </div>

          {/* Quick Note / Cover Note */}
          <div>
            <label className="font-semibold text-gray-700 block mb-1">Note to hiring manager (Optional)</label>
            <textarea
              rows={3}
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder="Highlight why your skills make you a fantastic fit for this role..."
              className="w-full px-3 py-2 text-xs border border-gray-300 rounded-lg focus:outline-none focus:border-[#0a66c2] resize-none"
            />
          </div>

          <div className="pt-2 text-[11px] text-gray-500 leading-relaxed">
            By submitting, you agree to share your LinkedIn profile, resume, and contact details with {job.company} for recruitment purposes.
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
              disabled={isSubmitting}
              className="px-6 py-2 text-xs font-semibold text-white bg-[#0a66c2] hover:bg-[#004182] rounded-full transition-all shadow-sm flex items-center gap-1.5"
            >
              {isSubmitting ? (
                <span>Submitting application...</span>
              ) : (
                <>
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Submit Application</span>
                </>
              )}
            </button>
          </div>

        </form>

      </div>
    </div>
  );
};

