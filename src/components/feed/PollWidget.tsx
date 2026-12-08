import React from 'react';
import { PollData } from '../../types';
import { CheckCircle2 } from 'lucide-react';

interface PollWidgetProps {
  pollData: PollData;
  onVote: (optionId: string) => void;
}

export const PollWidget: React.FC<PollWidgetProps> = ({ pollData, onVote }) => {
  const hasVoted = Boolean(pollData.userVotedOptionId);
  const totalVotes = Math.max(1, pollData.totalVotes);

  return (
    <div className="bg-slate-50 border border-slate-200/80 rounded-xl p-4 my-3">
      <h4 className="font-semibold text-gray-900 text-sm mb-3">
        {pollData.question}
      </h4>

      <div className="space-y-2.5">
        {pollData.options.map(option => {
          const isSelected = pollData.userVotedOptionId === option.id;
          const percentage = Math.round((option.votes / totalVotes) * 100);

          if (!hasVoted) {
            return (
              <button
                key={option.id}
                onClick={() => onVote(option.id)}
                className="w-full text-left px-4 py-2.5 rounded-full border border-gray-300 hover:border-[#0a66c2] hover:bg-blue-50/50 text-xs sm:text-sm font-semibold text-gray-700 hover:text-[#0a66c2] transition-all flex items-center justify-between group"
              >
                <span>{option.text}</span>
                <span className="w-4 h-4 rounded-full border border-gray-400 group-hover:border-[#0a66c2]"></span>
              </button>
            );
          }

          // Voted state: percentage bars
          return (
            <div key={option.id} className="relative rounded-lg overflow-hidden border border-gray-200 p-2.5 bg-white">
              {/* Animated fill progress bar */}
              <div 
                className={`absolute inset-y-0 left-0 transition-all duration-700 ease-out ${
                  isSelected ? 'bg-blue-100' : 'bg-gray-100'
                }`}
                style={{ width: `${percentage}%` }}
              />

              {/* Text content */}
              <div className="relative z-10 flex items-center justify-between text-xs sm:text-sm">
                <div className="flex items-center gap-2">
                  {isSelected && <CheckCircle2 className="w-4 h-4 text-[#0a66c2] shrink-0" />}
                  <span className={`font-medium ${isSelected ? 'font-bold text-[#0a66c2]' : 'text-gray-800'}`}>
                    {option.text}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="font-bold text-gray-700">{percentage}%</span>
                  <span className="text-[11px] text-gray-400">({option.votes})</span>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Poll stats footer */}
      <div className="mt-3 flex items-center justify-between text-xs text-gray-500 pt-2 border-t border-gray-200/50">
        <span>{pollData.totalVotes.toLocaleString()} votes</span>
        <span>{pollData.expiresIn || 'Poll open'}</span>
      </div>
    </div>
  );
};

