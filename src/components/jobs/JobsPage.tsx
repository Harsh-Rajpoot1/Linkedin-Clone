import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Job } from '../../types';
import { 
  Search, 
  MapPin, 
  Briefcase, 
  Bookmark, 
  BookmarkCheck, 
  CheckCircle2, 
  ExternalLink, 
  Building2, 
  PlusSquare, 
  Sparkles,
  DollarSign,
  Clock,
  Send
} from 'lucide-react';
import { EasyApplyModal } from '../modals/EasyApplyModal';
import { PostJobModal } from '../modals/PostJobModal';

export const JobsPage: React.FC = () => {
  const { 
    jobs, 
    selectedJob, 
    setSelectedJob, 
    toggleSaveJob, 
    currentUser 
  } = useApp();

  const [titleFilter, setTitleFilter] = useState('');
  const [locationFilter, setLocationFilter] = useState('');
  const [categoryFilter, setCategoryFilter] = useState<'all' | 'remote' | 'applied' | 'saved'>('all');
  
  const [isApplyModalOpen, setIsApplyModalOpen] = useState(false);
  const [isPostJobModalOpen, setIsPostJobModalOpen] = useState(false);

  // Filter jobs
  const filteredJobs = jobs.filter(job => {
    // Title filter
    if (titleFilter.trim()) {
      const q = titleFilter.toLowerCase();
      const matchTitle = job.title.toLowerCase().includes(q);
      const matchCompany = job.company.toLowerCase().includes(q);
      const matchSkills = job.skillsRequired.some(s => s.toLowerCase().includes(q));
      if (!matchTitle && !matchCompany && !matchSkills) return false;
    }

    // Location filter
    if (locationFilter.trim()) {
      if (!job.location.toLowerCase().includes(locationFilter.toLowerCase())) return false;
    }

    // Category filter
    if (categoryFilter === 'remote') return job.workplaceType === 'Remote';
    if (categoryFilter === 'applied') return job.hasApplied;
    if (categoryFilter === 'saved') return job.isSaved;

    return true;
  });

  const activeJob = selectedJob || filteredJobs[0] || null;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5">
      
      {/* Search Header Banner */}
      <div className="bg-white rounded-xl border border-[#e0dfdc] p-4 shadow-sm mb-4">
        <div className="flex flex-col md:flex-row items-center gap-3">
          
          {/* Job Title / Skill input */}
          <div className="relative flex-1 w-full">
            <Search className="w-4 h-4 text-gray-400 absolute left-3 top-3" />
            <input
              type="text"
              placeholder="Search by title, skill, or company"
              value={titleFilter}
              onChange={(e) => setTitleFilter(e.target.value)}
              className="w-full pl-9 pr-3 py-2 text-xs sm:text-sm border border-gray-300 rounded-lg focus:outline-none focus:border-[#0a66c2]"
            />
          </div>

          {/* Location input */}
          <div className="relative flex-1 w-full">
            <MapPin className="w-4 h-4 text-gray-400 absolute left-3 top-3" />
            <input
              type="text"
              placeholder="City, state, or 'Remote'"
              value={locationFilter}
              onChange={(e) => setLocationFilter(e.target.value)}
              className="w-full pl-9 pr-3 py-2 text-xs sm:text-sm border border-gray-300 rounded-lg focus:outline-none focus:border-[#0a66c2]"
            />
          </div>

          {/* Post a Job button */}
          <button
            onClick={() => setIsPostJobModalOpen(true)}
            className="w-full md:w-auto px-4 py-2 bg-blue-50 text-[#0a66c2] border border-blue-200 hover:bg-blue-100 rounded-lg text-xs sm:text-sm font-semibold flex items-center justify-center gap-1.5 transition-colors shrink-0"
          >
            <PlusSquare className="w-4 h-4" />
            <span>Post a Free Job</span>
          </button>

        </div>

        {/* Category Filter Pills */}
        <div className="flex items-center gap-2 mt-3 pt-3 border-t border-gray-100 overflow-x-auto text-xs">
          <button
            onClick={() => setCategoryFilter('all')}
            className={`px-3 py-1 rounded-full font-semibold border transition-colors shrink-0 ${
              categoryFilter === 'all' 
                ? 'bg-emerald-800 text-white border-emerald-800' 
                : 'text-gray-600 border-gray-300 hover:bg-gray-100'
            }`}
          >
            All Jobs ({jobs.length})
          </button>

          <button
            onClick={() => setCategoryFilter('remote')}
            className={`px-3 py-1 rounded-full font-semibold border transition-colors shrink-0 ${
              categoryFilter === 'remote' 
                ? 'bg-emerald-800 text-white border-emerald-800' 
                : 'text-gray-600 border-gray-300 hover:bg-gray-100'
            }`}
          >
            Remote Only
          </button>

          <button
            onClick={() => setCategoryFilter('applied')}
            className={`px-3 py-1 rounded-full font-semibold border transition-colors shrink-0 ${
              categoryFilter === 'applied' 
                ? 'bg-emerald-800 text-white border-emerald-800' 
                : 'text-gray-600 border-gray-300 hover:bg-gray-100'
            }`}
          >
            My Applications ({jobs.filter(j => j.hasApplied).length})
          </button>

          <button
            onClick={() => setCategoryFilter('saved')}
            className={`px-3 py-1 rounded-full font-semibold border transition-colors shrink-0 ${
              categoryFilter === 'saved' 
                ? 'bg-emerald-800 text-white border-emerald-800' 
                : 'text-gray-600 border-gray-300 hover:bg-gray-100'
            }`}
          >
            Saved Jobs ({jobs.filter(j => j.isSaved).length})
          </button>
        </div>
      </div>

      {/* Main Jobs Layout: 2 Columns */}
      <div className="flex flex-col lg:flex-row gap-5 items-start">
        
        {/* Left column: Job Listings */}
        <div className="w-full lg:w-[420px] space-y-2.5 shrink-0 max-h-[820px] overflow-y-auto pr-1">
          <div className="text-xs font-bold text-gray-500 px-1">
            Showing {filteredJobs.length} {filteredJobs.length === 1 ? 'position' : 'positions'}
          </div>

          {filteredJobs.length === 0 ? (
            <div className="bg-white rounded-xl border border-[#e0dfdc] p-8 text-center text-gray-500 text-xs">
              No matching jobs found. Try adjusting your search filters.
            </div>
          ) : (
            filteredJobs.map(job => {
              const isSelected = activeJob?.id === job.id;
              return (
                <div
                  key={job.id}
                  onClick={() => setSelectedJob(job)}
                  className={`bg-white rounded-xl border p-4 cursor-pointer transition-all ${
                    isSelected 
                      ? 'border-[#0a66c2] ring-1 ring-[#0a66c2] shadow-sm' 
                      : 'border-[#e0dfdc] hover:border-gray-400 hover:shadow-xs'
                  }`}
                >
                  <div className="flex items-start gap-3">
                    <img
                      src={job.companyLogo}
                      alt={job.company}
                      className="w-12 h-12 rounded object-cover border border-gray-200 shrink-0"
                    />

                    <div className="flex-1 min-w-0">
                      <h4 className="font-bold text-gray-900 text-sm hover:text-[#0a66c2] truncate">
                        {job.title}
                      </h4>
                      <p className="text-xs text-gray-700 font-medium">{job.company}</p>
                      <p className="text-xs text-gray-500 mt-0.5">{job.location} ({job.workplaceType})</p>

                      <div className="flex items-center gap-2 mt-2">
                        <span className="text-[11px] text-emerald-700 bg-emerald-50 font-semibold px-2 py-0.5 rounded">
                          {job.salary.split('•')[0]}
                        </span>
                      </div>

                      <div className="flex items-center justify-between text-[11px] text-gray-400 mt-2.5 pt-2 border-t border-gray-100">
                        <span>{job.postedAt} • {job.applicantsCount} applicants</span>
                        
                        {job.hasApplied && (
                          <span className="text-emerald-600 font-bold flex items-center gap-1">
                            <CheckCircle2 className="w-3.5 h-3.5" />
                            Applied
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>

        {/* Right column: Active Job Details */}
        <div className="flex-1 w-full bg-white rounded-xl border border-[#e0dfdc] shadow-sm p-6 max-h-[820px] overflow-y-auto">
          {activeJob ? (
            <div>
              {/* Job Header */}
              <div className="flex items-start justify-between gap-4 pb-4 border-b border-gray-100">
                <div className="flex items-start gap-3.5">
                  <img
                    src={activeJob.companyLogo}
                    alt={activeJob.company}
                    className="w-16 h-16 rounded-lg object-cover border border-gray-200 shrink-0"
                  />
                  <div>
                    <h2 className="text-xl font-bold text-gray-900 leading-tight">
                      {activeJob.title}
                    </h2>
                    <p className="text-sm font-semibold text-gray-700 mt-1">{activeJob.company}</p>
                    <p className="text-xs text-gray-500 mt-0.5">
                      {activeJob.location} • {activeJob.workplaceType} • {activeJob.jobType}
                    </p>
                    <p className="text-xs text-gray-400 mt-1">
                      Posted {activeJob.postedAt} • {activeJob.applicantsCount} applicants
                    </p>
                  </div>
                </div>

                {/* Save Job Button */}
                <button
                  onClick={() => toggleSaveJob(activeJob.id)}
                  className="p-2 text-gray-400 hover:text-black hover:bg-gray-100 rounded-full transition-colors"
                  title={activeJob.isSaved ? 'Remove from saved' : 'Save job'}
                >
                  {activeJob.isSaved ? (
                    <BookmarkCheck className="w-6 h-6 text-[#0a66c2]" />
                  ) : (
                    <Bookmark className="w-6 h-6" />
                  )}
                </button>
              </div>

              {/* Action Buttons: Easy Apply */}
              <div className="py-4 flex items-center gap-3">
                {activeJob.hasApplied ? (
                  <div className="flex items-center gap-2 px-5 py-2 rounded-full bg-emerald-50 text-emerald-800 font-bold text-xs border border-emerald-200">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                    <span>Application Submitted</span>
                  </div>
                ) : (
                  <button
                    onClick={() => setIsApplyModalOpen(true)}
                    className="flex items-center gap-2 px-6 py-2.5 rounded-full font-bold text-xs sm:text-sm text-white bg-[#0a66c2] hover:bg-[#004182] transition-all shadow-sm"
                  >
                    <Send className="w-4 h-4" />
                    <span>Easy Apply</span>
                  </button>
                )}

                <button
                  onClick={() => toggleSaveJob(activeJob.id)}
                  className="px-5 py-2.5 rounded-full font-semibold text-xs sm:text-sm border border-[#0a66c2] text-[#0a66c2] hover:bg-blue-50 transition-colors"
                >
                  {activeJob.isSaved ? 'Saved' : 'Save'}
                </button>
              </div>

              {/* Job Compensation & Highlights */}
              <div className="bg-gray-50 rounded-xl p-4 my-2 border border-gray-200 space-y-2 text-xs">
                <div className="flex items-center gap-2 font-bold text-gray-900">
                  <DollarSign className="w-4 h-4 text-emerald-600" />
                  <span>{activeJob.salary}</span>
                </div>
                <div className="flex items-center gap-2 text-gray-600">
                  <Briefcase className="w-4 h-4 text-gray-500" />
                  <span>{activeJob.jobType} • {activeJob.workplaceType}</span>
                </div>
              </div>

              {/* Skills Tags */}
              <div className="my-5">
                <h4 className="font-bold text-gray-900 text-xs uppercase tracking-wider mb-2">
                  Skills Associated With This Role
                </h4>
                <div className="flex flex-wrap gap-2">
                  {activeJob.skillsRequired.map((skill, idx) => (
                    <span
                      key={idx}
                      className="px-3 py-1 bg-blue-50/70 border border-blue-200 text-[#0a66c2] font-semibold text-xs rounded-full"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              {/* About the role */}
              <div className="space-y-4 text-xs sm:text-sm text-gray-800 leading-relaxed border-t border-gray-100 pt-5">
                <div>
                  <h3 className="font-bold text-gray-900 text-sm mb-2">About the job</h3>
                  <p className="whitespace-pre-line text-gray-700">{activeJob.description}</p>
                </div>

                <div>
                  <h4 className="font-bold text-gray-900 text-sm mb-2">Requirements</h4>
                  <ul className="list-disc list-inside space-y-1.5 text-gray-700">
                    {activeJob.requirements.map((req, idx) => (
                      <li key={idx} className="leading-snug">{req}</li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* About the company */}
              <div className="border-t border-gray-100 pt-5 mt-5">
                <h3 className="font-bold text-gray-900 text-sm mb-2">About {activeJob.company}</h3>
                <div className="flex items-center gap-3">
                  <img src={activeJob.companyLogo} alt={activeJob.company} className="w-12 h-12 rounded object-cover border" />
                  <div>
                    <h5 className="font-bold text-gray-900 text-xs sm:text-sm">{activeJob.company}</h5>
                    <p className="text-xs text-gray-500">Internet • 10,000+ employees • 14,200 followers on LinkedIn</p>
                  </div>
                </div>
              </div>

            </div>
          ) : (
            <div className="p-12 text-center text-gray-400">
              Select a job on the left to see details
            </div>
          )}
        </div>

      </div>

      {/* Modals */}
      <EasyApplyModal
        job={activeJob}
        isOpen={isApplyModalOpen}
        onClose={() => setIsApplyModalOpen(false)}
      />

      <PostJobModal
        isOpen={isPostJobModalOpen}
        onClose={() => setIsPostJobModalOpen(false)}
      />

    </div>
  );
};

