import { NotificationBell } from '../components/NotificationBell';
import React, { useState } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { Menu, ChevronRight } from 'lucide-react';
import { RpduSidebar } from '../components/rpduComponent/RpduSidebar';
import { AdminSidebar } from '../components/adminComponent/AdminSidebar';
import { useAuth } from '../context/AuthContext';

export const RpduLayout: React.FC = () => {
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);
  const location = useLocation();
  const { profile } = useAuth();
  // Admin is the superset of every role: keep the unified admin sidebar in every tree.
  const Sidebar = profile?.role === 'ADMIN' ? AdminSidebar : RpduSidebar;

  const getPageTitle = () => {
    if (location.pathname === '/rpdu/profile') return 'Institutional Profile & Affiliation';
    if (location.pathname.startsWith('/rpdu/archive/preview') || location.pathname.includes('/archive/') && location.pathname.includes('/preview')) {
      return 'Official Document Preview';
    }
    if (location.pathname.startsWith('/rpdu/archive') || location.pathname.startsWith('/rpdu/issued-documents')) return 'Issued Documents & Contracts Archive';
    if (location.pathname.startsWith('/rpdu/letters')) return 'Official Letters';
    if (location.pathname.startsWith('/rpdu/memos') || location.pathname.startsWith('/rpdu/aihr-memos')) return 'Official Memoranda Desk';
    if (location.pathname.startsWith('/rpdu/outsourced-projects')) return 'Outsourced Projects';
    if (location.pathname.startsWith('/rpdu/aihr-invitations')) return 'AIHR Invitations';
    if (location.pathname.startsWith('/rpdu/aihr')) return 'AIHR & En Banc Deliberation';
    if (location.pathname.startsWith('/rpdu/screening')) return 'Preliminary Screening — Concept Proposals';
    if (location.pathname.startsWith('/rpdu/clearance')) return 'Technical Review Clearance (COTR)';
    if (location.pathname.startsWith('/rpdu/contracts')) return 'Contracts & Notarization (PSC)';
    if (location.pathname.startsWith('/rpdu/scheduling') || location.pathname.startsWith('/rpdu/notarization')) return 'Inception Meetings & Special Order Scheduling';
    if (location.pathname.startsWith('/rpdu/proposals')) return 'Proposals Queue';
    if (location.pathname.startsWith('/rpdu/evaluators')) return 'Evaluators Panel';
    if (/^\/rpdu\/evaluations\/.+\/assign$/.test(location.pathname)) return 'Assign Evaluators';
    if (/^\/rpdu\/evaluations\/.+/.test(location.pathname)) return 'Proposal Review Panel';
    if (location.pathname.startsWith('/rpdu/evaluations')) return 'Technical Evaluations';
    if (location.pathname.startsWith('/rpdu/external-funding')) return 'External Funding Requests';
    if (/^\/rpdu\/budgets\/.+/.test(location.pathname)) return 'Line-Item Budget Review Workspace';
    if (location.pathname.startsWith('/rpdu/budgets')) return 'Budget Allocations Review Desk';
    if (location.pathname.startsWith('/rpdu/grants')) return 'Approved Institutional Grants';
    return 'Call for Proposals & Grants Management';
  };


  return (
    <div className="min-h-screen bg-slate-100 flex flex-col lg:flex-row text-slate-800 font-sans selection:bg-[#C8102E] selection:text-white">
      {/* Shared Sidebar; admin sees the unified sidebar */}
      <Sidebar
        mobileOpen={mobileSidebarOpen}
        onCloseMobile={() => setMobileSidebarOpen(false)}
      />

      {/* Main Content Column */}
      <div className="flex-1 flex flex-col min-w-0 lg:pl-72">
        {/* Scoped Arrow Animation */}
        <style>{`
          @keyframes arrowMove {
            0%, 100% {
              transform: translateX(0);
            }
            50% {
              transform: translateX(6px);
            }
          }
          .animate-arrow-move {
            animation: arrowMove 1.1s ease-in-out infinite;
          }
        `}</style>

        {/* RPDU Header / Navbar */}
        <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-md border-b border-slate-200/80 px-3.5 sm:px-6 lg:px-8 py-3 sm:py-3.5 flex items-center justify-between shadow-xs">
          <div className="flex items-center gap-2.5 sm:gap-3.5 min-w-0 flex-1 mr-2">
            {/* Mobile Hamburger Button */}
            <button
              type="button"
              onClick={() => setMobileSidebarOpen(true)}
              className="lg:hidden p-2 rounded-xl text-slate-600 hover:text-slate-900 hover:bg-slate-100 transition-colors cursor-pointer shrink-0"
              aria-label="Open Sidebar Menu"
            >
              <Menu className="w-5 h-5" />
            </button>

            {/* Current Page Indicator with Animated Moving Arrow ">" */}
            <div className="flex items-center gap-2 sm:gap-3 min-w-0">
              <ChevronRight className="w-6 h-6 sm:w-6.5 sm:h-6.5 text-[#C8102E] animate-arrow-move shrink-0" strokeWidth={2.5} />
              <h1 className="text-sm sm:text-base lg:text-lg font-semibold text-slate-800 tracking-tight truncate">
                {getPageTitle()}
              </h1>
            </div>
          </div>

          {/* Right Header: Notifications Only */}
          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            <NotificationBell />
          </div>
        </header>

        {/* RPDU Main Workspace */}
        <main className="flex-1 p-3.5 sm:p-6 lg:p-8 w-full max-w-full overflow-x-clip">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default RpduLayout;
