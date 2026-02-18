import React from 'react';

const ActivityPanel: React.FC = () => {
  return (
    <div className="bg-white border border-[#cfd7e7] rounded-xl p-6 shadow-sm">
      <div className="flex items-center justify-between mb-6">
        <h3 className="font-bold text-[#0d121b]">Activity &amp; Feedback</h3>
        <span className="material-symbols-outlined text-[#4c669a] text-xl">history</span>
      </div>
      <div className="flex flex-col gap-6">
        {/* Feedback 1 */}
        <div className="flex gap-4">
          <div className="size-8 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
            <span className="material-symbols-outlined text-primary text-sm">comment</span>
          </div>
          <div className="flex flex-col">
            <p className="text-xs font-medium text-[#0d121b] leading-relaxed">
              <span className="font-bold">Prof. Smith</span> left a comment on your <span className="text-primary">Final Thesis</span>
            </p>
            <p className="text-[10px] text-[#4c669a] mt-1">10 mins ago</p>
          </div>
        </div>
        {/* Feedback 2 */}
        <div className="flex gap-4">
          <div className="size-8 rounded-full bg-green-100 flex items-center justify-center flex-shrink-0">
            <span className="material-symbols-outlined text-green-600 text-sm">grade</span>
          </div>
          <div className="flex flex-col">
            <p className="text-xs font-medium text-[#0d121b] leading-relaxed">
              New grade published for <span className="font-bold">History Essay</span>
            </p>
            <div className="bg-green-50 text-green-700 font-bold px-2 py-1 rounded text-[10px] w-fit mt-1">Grade: A-</div>
            <p className="text-[10px] text-[#4c669a] mt-1">2 hours ago</p>
          </div>
        </div>
        {/* Feedback 3 */}
        <div className="flex gap-4">
          <div className="size-8 rounded-full bg-amber-100 flex items-center justify-center flex-shrink-0">
            <span className="material-symbols-outlined text-amber-600 text-sm">assignment_late</span>
          </div>
          <div className="flex flex-col">
            <p className="text-xs font-medium text-[#0d121b] leading-relaxed">
              Deadline approaching for <span className="font-bold">Term Project</span>
            </p>
            <p className="text-[10px] text-red-500 font-bold mt-1">Due in 4 hours</p>
          </div>
        </div>
      </div>
      <button className="w-full mt-8 py-2.5 text-xs font-bold text-[#4c669a] hover:bg-[#e7ebf3] rounded-lg transition-colors border border-[#cfd7e7]">
        View All Notifications
      </button>
    </div>
  );
};

export default ActivityPanel;
