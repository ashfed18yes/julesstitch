import React from 'react';

const Sidebar: React.FC = () => {
  return (
    <aside className="w-64 flex-shrink-0 flex flex-col border-r border-[#cfd7e7] bg-white dark:bg-[#1a2233] h-full">
      <div className="p-6 flex flex-col h-full justify-between">
        <div className="flex flex-col gap-8">
          {/* Brand Logo */}
          <div className="flex items-center gap-3">
            <div className="bg-primary rounded-lg p-2 text-white">
              <span className="material-symbols-outlined text-2xl">grid_view</span>
            </div>
            <div className="flex flex-col">
              <h1 className="text-[#0d121b] dark:text-white text-lg font-bold leading-none">Prism</h1>
              <p className="text-[#4c669a] text-xs font-normal">Student Portal</p>
            </div>
          </div>
          {/* Nav Links */}
          <nav className="flex flex-col gap-2">
            <a className="flex items-center gap-3 px-3 py-2.5 rounded-lg active-nav transition-colors" href="#">
              <span className="material-symbols-outlined">folder_open</span>
              <span className="text-sm font-medium">My Submissions</span>
            </a>
            <a className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-[#4c669a] hover:bg-primary/5 transition-colors" href="#">
              <span className="material-symbols-outlined">edit_note</span>
              <span className="text-sm font-medium">Drafts</span>
            </a>
            <a className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-[#4c669a] hover:bg-primary/5 transition-colors" href="#">
              <span className="material-symbols-outlined">archive</span>
              <span className="text-sm font-medium">Archived</span>
            </a>
            <a className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-[#4c669a] hover:bg-primary/5 transition-colors" href="#">
              <span className="material-symbols-outlined">settings</span>
              <span className="text-sm font-medium">Settings</span>
            </a>
          </nav>
        </div>
        {/* User Profile */}
        <div className="mt-auto pt-6 border-t border-[#cfd7e7]">
          <div className="flex items-center gap-3">
            <div className="bg-primary/20 rounded-full size-10 flex items-center justify-center text-primary font-bold">
              JD
            </div>
            <div className="flex flex-col overflow-hidden">
              <p className="text-sm font-bold text-[#0d121b] truncate">Jane Doe</p>
              <p className="text-xs text-[#4c669a] truncate">j.doe@university.edu</p>
            </div>
          </div>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
