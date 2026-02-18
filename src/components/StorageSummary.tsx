import React from 'react';

const StorageSummary: React.FC = () => {
  return (
    <div className="bg-[#1a2233] text-white rounded-xl p-6 shadow-sm">
      <h4 className="text-sm font-bold mb-4">Storage Usage</h4>
      <div className="w-full bg-white/10 h-2 rounded-full mb-3">
        <div className="bg-primary h-full rounded-full w-[65%] shadow-[0_0_10px_rgba(19,91,236,0.5)]"></div>
      </div>
      <div className="flex justify-between text-[10px] text-white/60">
        <span>1.2 GB of 2.0 GB used</span>
        <span>65%</span>
      </div>
      <button className="w-full mt-4 py-2 bg-white/5 hover:bg-white/10 rounded-lg text-xs font-bold transition-colors">
        Manage Storage
      </button>
    </div>
  );
};

export default StorageSummary;
