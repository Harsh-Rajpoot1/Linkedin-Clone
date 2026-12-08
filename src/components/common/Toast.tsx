import React from 'react';
import { useApp } from '../../context/AppContext';
import { CheckCircle2, AlertCircle, Info } from 'lucide-react';

export const Toast: React.FC = () => {
  const { toast } = useApp();

  if (!toast) return null;

  const icons = {
    success: <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0" />,
    error: <AlertCircle className="w-5 h-5 text-red-500 shrink-0" />,
    info: <Info className="w-5 h-5 text-blue-500 shrink-0" />
  };

  const bgStyles = {
    success: 'bg-white border-emerald-200 text-slate-800 shadow-xl',
    error: 'bg-white border-red-200 text-slate-800 shadow-xl',
    info: 'bg-white border-blue-200 text-slate-800 shadow-xl'
  };

  const type = toast.type || 'info';

  return (
    <div className="fixed bottom-6 right-6 z-50 animate-bounce-short">
      <div className={`flex items-center gap-3 px-4 py-3 rounded-xl border ${bgStyles[type]} shadow-2xl max-w-md transition-all duration-300`}>
        {icons[type]}
        <p className="text-sm font-medium">{toast.message}</p>
      </div>
    </div>
  );
};

