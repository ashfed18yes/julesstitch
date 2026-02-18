import React from 'react';
import SubmissionCard from './SubmissionCard';
import ActivityPanel from './ActivityPanel';
import StorageSummary from './StorageSummary';

const Dashboard: React.FC = () => {
  return (
    <div className="flex-1 overflow-y-auto p-8 flex gap-8">
      {/* Left Grid Section */}
      <div className="flex-1 flex flex-col gap-8">
        {/* Hero Upload Prompt */}
        <section className="bg-primary/5 border-2 border-dashed border-primary/30 rounded-xl p-8 flex items-center justify-between">
          <div className="flex gap-6 items-center">
            <div className="bg-primary text-white p-4 rounded-xl shadow-lg shadow-primary/20">
              <span className="material-symbols-outlined text-4xl">cloud_upload</span>
            </div>
            <div>
              <h3 className="text-xl font-bold text-[#0d121b]">Ready for your next submission?</h3>
              <p className="text-[#4c669a] mt-1">Drag and drop your files here or click the button to browse.</p>
            </div>
          </div>
          <button className="bg-white border border-primary text-primary px-6 py-2.5 rounded-lg text-sm font-bold hover:bg-primary/5 transition-colors">
            Select Files
          </button>
        </section>

        {/* Filter Tabs */}
        <div className="flex border-b border-[#cfd7e7] gap-8">
          <button className="pb-3 px-1 border-b-2 border-primary text-primary text-sm font-bold">All Files</button>
          <button className="pb-3 px-1 border-b-2 border-transparent text-[#4c669a] text-sm font-medium hover:text-primary">Documents</button>
          <button className="pb-3 px-1 border-b-2 border-transparent text-[#4c669a] text-sm font-medium hover:text-primary">Presentations</button>
          <button className="pb-3 px-1 border-b-2 border-transparent text-[#4c669a] text-sm font-medium hover:text-primary">Graded</button>
        </div>

        {/* Submission Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 pb-8">
          {/* Card 1 */}
          <SubmissionCard
            type="file"
            title="Final Thesis - V1"
            subtitle="Advanced Physics • Nov 12, 2023"
            status="Published"
            statusColor="green"
            icon="description"
            iconColorClass="text-primary"
            bgColorClass="bg-[#f0f4ff]"
            footerContent={
              <>
                <div className="flex -space-x-2">
                  <div className="size-6 rounded-full bg-primary/10 border-2 border-white flex items-center justify-center text-[8px] font-bold">PS</div>
                </div>
                <button className="text-primary hover:underline text-sm font-bold">View Details</button>
              </>
            }
          />

          {/* Card 2 */}
          <SubmissionCard
            type="presentation"
            title="Quantum Mechanics Pres"
            subtitle="Physics 101 • 2 hrs ago"
            status="Draft"
            statusColor="amber"
            icon="slideshow"
            iconColorClass="text-amber-500"
            bgColorClass="bg-[#fff9eb]"
            footerContent={
              <>
                <div className="flex items-center gap-1 text-[#4c669a]">
                  <span className="material-symbols-outlined text-sm">history</span>
                  <span className="text-[10px]">Autosaved</span>
                </div>
                <button className="text-primary hover:underline text-sm font-bold">Edit Draft</button>
              </>
            }
          />

          {/* Card 3 */}
          <SubmissionCard
            type="article"
            title="Lab Report: Conductivity"
            subtitle="Chemistry Lab • Oct 28, 2023"
            status="Submitted"
            statusColor="blue"
            icon="article"
            iconColorClass="text-blue-500"
            bgColorClass="bg-[#e7ebf3]"
            footerContent={
              <>
                <div className="flex items-center gap-1 text-green-600">
                  <span className="material-symbols-outlined text-sm">check_circle</span>
                  <span className="text-[10px] font-medium">Pending Grade</span>
                </div>
                <button className="text-primary hover:underline text-sm font-bold">Manage</button>
              </>
            }
          />

          {/* Card 4 (New Template Card) */}
          <SubmissionCard type="empty" />
        </div>
      </div>

      {/* Right Notifications Panel */}
      <aside className="w-80 flex-shrink-0 flex flex-col gap-6">
        <ActivityPanel />
        <StorageSummary />
      </aside>
    </div>
  );
};

export default Dashboard;
