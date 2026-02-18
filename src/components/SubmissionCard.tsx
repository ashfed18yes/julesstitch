import React from 'react';

interface SubmissionCardProps {
  type: 'file' | 'presentation' | 'article' | 'empty';
  title?: string;
  subtitle?: string;
  status?: string;
  statusColor?: 'green' | 'amber' | 'blue';
  icon?: string;
  iconColorClass?: string;
  bgColorClass?: string;
  footerContent?: React.ReactNode;
}

const SubmissionCard: React.FC<SubmissionCardProps> = ({
  type,
  title,
  subtitle,
  status,
  statusColor,
  icon,
  iconColorClass,
  bgColorClass,
  footerContent,
}) => {
  if (type === 'empty') {
    return (
      <div className="bg-white/50 border-2 border-dashed border-[#cfd7e7] rounded-xl flex flex-col items-center justify-center gap-2 h-[264px] group hover:border-primary transition-colors cursor-pointer">
        <div className="p-3 rounded-full bg-white shadow-sm text-[#4c669a] group-hover:text-primary group-hover:bg-primary/5 transition-colors">
          <span className="material-symbols-outlined text-3xl">add</span>
        </div>
        <span className="text-sm font-bold text-[#4c669a] group-hover:text-primary">Create Empty Draft</span>
      </div>
    );
  }

  let statusBadgeClass = '';
  if (statusColor === 'green') statusBadgeClass = 'bg-green-100 text-green-700';
  if (statusColor === 'amber') statusBadgeClass = 'bg-amber-100 text-amber-700';
  if (statusColor === 'blue') statusBadgeClass = 'bg-blue-100 text-blue-700';

  return (
    <div className="bg-white rounded-xl shadow-sm border border-[#cfd7e7] overflow-hidden hover:shadow-md transition-shadow group">
      <div className={`h-40 ${bgColorClass} relative overflow-hidden flex items-center justify-center`}>
        <div className={`bg-white/80 backdrop-blur p-4 rounded-lg shadow-sm border border-primary/10`}>
          <span className={`material-symbols-outlined text-5xl ${iconColorClass}`}>{icon}</span>
        </div>
        {status && (
          <div className="absolute top-3 right-3">
            <span className={`${statusBadgeClass} text-[10px] font-bold px-2 py-1 rounded-full uppercase tracking-wider`}>
              {status}
            </span>
          </div>
        )}
      </div>
      <div className="p-4">
        <h4 className="font-bold text-[#0d121b] mb-1 truncate">{title}</h4>
        <p className="text-xs text-[#4c669a] mb-4">{subtitle}</p>
        <div className="flex items-center justify-between">
            {footerContent}
        </div>
      </div>
    </div>
  );
};

export default SubmissionCard;
