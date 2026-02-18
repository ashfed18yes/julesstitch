import React from 'react';

const Header: React.FC = () => {
  return (
    <header className="flex items-center justify-between border-b border-[#cfd7e7] bg-white dark:bg-[#1a2233] px-8 py-4">
      <div className="flex items-center gap-6 flex-1">
        <h2 className="text-[#0d121b] dark:text-white text-xl font-bold tracking-tight">Submission Dashboard</h2>
        <div className="relative w-full max-w-md">
          <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-[#4c669a] text-xl">search</span>
          <input className="w-full bg-[#e7ebf3] border-none rounded-lg py-2 pl-10 pr-4 text-sm focus:ring-2 focus:ring-primary/20" placeholder="Search documents or presentations..." type="text"/>
        </div>
      </div>
      <div className="flex items-center gap-4">
        <button className="p-2 text-[#4c669a] hover:bg-[#e7ebf3] rounded-lg relative">
          <span className="material-symbols-outlined">notifications</span>
          <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 border-2 border-white rounded-full"></span>
        </button>
        <button className="p-2 text-[#4c669a] hover:bg-[#e7ebf3] rounded-lg">
          <span className="material-symbols-outlined">help</span>
        </button>
        <div className="h-8 w-[1px] bg-[#cfd7e7] mx-2"></div>
        <button className="bg-primary hover:bg-primary/90 text-white px-4 py-2 rounded-lg text-sm font-bold flex items-center gap-2 transition-all">
          <span className="material-symbols-outlined text-lg">add_circle</span>
          Upload New
        </button>
      </div>
    </header>
  );
};

export default Header;
