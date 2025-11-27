import React from "react";

// Icons as SVG components
const BackIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
    <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 19.5 3 12m0 0 7.5-7.5M3 12h18" />
  </svg>
);

const SearchIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
    <path strokeLinecap="round" strokeLinejoin="round" d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z" />
  </svg>
);

const MoreIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.75a.75.75 0 1 1 0-1.5.75.75 0 0 1 0 1.5ZM12 12.75a.75.75 0 1 1 0-1.5.75.75 0 0 1 0 1.5ZM12 18.75a.75.75 0 1 1 0-1.5.75.75 0 0 1 0 1.5Z" />
  </svg>
);

const DownloadIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
    <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75 12 15.75 15 12.75M12 15.75V3.75M8.25 19.5H15.75M12 19.5h0" />
    <circle cx="12" cy="12" r="9" strokeWidth={1.5} stroke="currentColor" />
  </svg>
);

const StarIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-3 h-3 text-white">
    <path fillRule="evenodd" d="M10.788 3.21c.448-1.077 1.976-1.077 2.424 0l2.082 5.007 5.404.433c1.164.093 1.636 1.545.749 2.305l-4.117 3.527 1.257 5.273c.271 1.136-.964 2.033-1.96 1.425L12 18.354 7.373 21.18c-.996.608-2.231-.29-1.96-1.425l1.257-5.273-4.117-3.527c-.887-.76-.415-2.212.749-2.305l5.404-.433 2.082-5.006z" clipRule="evenodd" />
  </svg>
);

const ShieldCheckIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
    <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75 11.25 15 15 9.75M21 12c0 1.268-.63 2.39-1.593 3.068a3.745 3.745 0 0 1-1.043 3.296 3.745 3.745 0 0 1-3.296 1.043A3.745 3.745 0 0 1 12 21c-1.268 0-2.39-.63-3.068-1.593a3.746 3.746 0 0 1-3.296-1.043 3.745 3.745 0 0 1-1.043-3.296A3.745 3.745 0 0 1 3 12c0-1.268.63-2.39 1.593-3.068a3.745 3.745 0 0 1 1.043-3.296 3.746 3.746 0 0 1 3.296-1.043A3.746 3.746 0 0 1 12 3c1.268 0 2.39.63 3.068 1.593a3.746 3.746 0 0 1 3.296 1.043 3.746 3.746 0 0 1 1.043 3.296A3.745 3.745 0 0 1 21 12Z" />
  </svg>
);

const ArrowRightIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
    <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3" />
  </svg>
);

// Bottom Nav Icons
const GameIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
    <path strokeLinecap="round" strokeLinejoin="round" d="M15.59 14.37a6 6 0 0 1-5.84 7.38v-4.8m5.84-2.58a14.98 14.98 0 0 0 6.16-12.12A14.98 14.98 0 0 0 9.631 8.41m5.96 5.96a14.926 14.926 0 0 1-5.841 2.58m-.119-8.54a6 6 0 0 0-7.381 5.84h4.8m2.581-5.84a14.927 14.927 0 0 0-2.58 5.84m2.699 2.7c-.103.021-.207.041-.311.06a15.09 15.09 0 0 1-2.448-2.448 14.9 14.9 0 0 1 .06-.312m-2.24 2.39a4.493 4.493 0 0 0-1.757 4.306 4.493 4.493 0 0 0 4.306-1.758M16.5 9a1.5 1.5 0 1 1-3 0 1.5 1.5 0 0 1 3 0Z" />
  </svg>
);

const AppsIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
    <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6A2.25 2.25 0 0 1 6 3.75h2.25A2.25 2.25 0 0 1 10.5 6v2.25a2.25 2.25 0 0 1-2.25 2.25H6a2.25 2.25 0 0 1-2.25-2.25V6ZM3.75 15.75A2.25 2.25 0 0 1 6 13.5h2.25a2.25 2.25 0 0 1 2.25 2.25V18a2.25 2.25 0 0 1-2.25 2.25H6A2.25 2.25 0 0 1 3.75 18v-2.25ZM13.5 6a2.25 2.25 0 0 1 2.25-2.25H18A2.25 2.25 0 0 1 20.25 6v2.25A2.25 2.25 0 0 1 18 10.5h-2.25a2.25 2.25 0 0 1-2.25-2.25V6ZM13.5 15.75a2.25 2.25 0 0 1 2.25-2.25H18a2.25 2.25 0 0 1 2.25 2.25V18A2.25 2.25 0 0 1 18 20.25h-2.25A2.25 2.25 0 0 1 13.5 18v-2.25Z" />
  </svg>
);

const BookIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.042A8.967 8.967 0 0 0 6 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 0 1 6 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 0 1 6-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0 0 18 18a8.967 8.967 0 0 0-6 2.292m0-14.25v14.25" />
  </svg>
);

const UserIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
    <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0ZM4.501 20.118a7.5 7.5 0 0 1 14.998 0A17.933 17.933 0 0 1 12 21.75c-2.676 0-5.216-.584-7.499-1.632Z" />
  </svg>
);

// E Rating Icon
const EIcon = () => (
  <div className="w-6 h-6 bg-black border border-white flex items-center justify-center text-[10px] font-bold">
    E
  </div>
);

export default function AppStore() {
  return (
    <div className="bg-[#1c1c1c] min-h-screen text-gray-200 font-sans pb-20">
      {/* Top Bar */}
      <div className="flex items-center justify-between p-4 sticky top-0 bg-[#1c1c1c] z-10">
        <button>
          <BackIcon />
        </button>
        <div className="flex items-center space-x-4">
          <div className="relative">
             <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6 rotate-90">
                <path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5v2.25A2.25 2.25 0 0 0 5.25 21h13.5A2.25 2.25 0 0 0 21 18.75V16.5M16.5 12 12 16.5m0 0L7.5 12m4.5 4.5V3" />
            </svg>
            <div className="absolute top-0 right-0 w-2 h-2 bg-pink-400 rounded-full"></div>
          </div>
          <div className="flex items-center bg-yellow-600/30 px-2 py-1 rounded-full space-x-1 border border-yellow-600/50">
             <div className="w-4 h-4 flex items-center justify-center rounded-sm bg-gradient-to-br from-yellow-400 to-yellow-600 transform rotate-45">
                <div className="w-2 h-2 bg-yellow-200/50"></div>
             </div>
             <span className="text-yellow-400 text-xs font-bold">852</span>
          </div>
          <button>
            <MoreIcon />
          </button>
        </div>
      </div>

      <div className="px-5">
        {/* Header Section */}
        <div className="flex space-x-4 mt-2">
          <div className="w-16 h-16 rounded-2xl overflow-hidden shrink-0 bg-white flex items-center justify-center">
             {/* Simple Opera Logo representation */}
             <div className="w-12 h-12 rounded-full border-[6px] border-red-600"></div>
          </div>
          <div className="flex-1">
            <h1 className="text-2xl font-semibold text-white leading-tight">Opera: Private Web Browser</h1>
            <div className="text-blue-400 text-sm mt-1">Opera</div>
            <div className="text-gray-400 text-xs mt-1">Contains ads • In-app purchases</div>
          </div>
        </div>

        {/* Stats Row */}
        <div className="flex items-center justify-between mt-6 px-2">
          <div className="flex flex-col items-center">
            <div className="flex items-center space-x-1">
              <span className="text-sm font-bold text-white">4.7</span>
              <StarIcon />
            </div>
            <div className="text-xs text-gray-400">4M reviews <span className="text-[10px] border border-gray-500 rounded-full w-3 h-3 inline-flex items-center justify-center">i</span></div>
          </div>
          <div className="w-[1px] h-6 bg-gray-600"></div>
          <div className="flex flex-col items-center">
            <ShieldCheckIcon />
            <div className="text-xs text-gray-400 mt-1">Verified <span className="text-[10px] border border-gray-500 rounded-full w-3 h-3 inline-flex items-center justify-center">i</span></div>
          </div>
          <div className="w-[1px] h-6 bg-gray-600"></div>
          <div className="flex flex-col items-center">
            <EIcon />
            <div className="text-xs text-gray-400 mt-1">Everyone</div>
          </div>
        </div>

        {/* Install/Remove Button */}
        <div className="mt-6">
          <button className="w-full bg-blue-300 text-slate-900 font-semibold py-2.5 rounded-3xl hover:bg-blue-200 transition-colors">
            Remove
          </button>
        </div>

        {/* Screenshots */}
        <div className="flex space-x-3 overflow-x-auto mt-8 pb-4 scrollbar-hide">
             {[1, 2, 3, 4].map((i) => (
                 <div key={i} className="w-28 h-52 bg-gray-800 rounded-xl shrink-0 overflow-hidden relative">
                    {/* Placeholder content for screenshots */}
                    <div className="absolute inset-0 flex flex-col items-center justify-center p-2 text-center">
                        {i === 1 && (
                            <>
                                <div className="text-[8px] uppercase tracking-widest mb-2 font-bold">Your privacy</div>
                                <div className="text-[8px] uppercase tracking-widest font-bold">Our priority</div>
                                <div className="mt-4 opacity-50 text-6xl font-serif">?</div>
                            </>
                        )}
                        {i === 2 && (
                            <>
                                <div className="bg-white/10 px-1 rounded text-[6px] mb-1">VPN</div>
                                <div className="text-[8px] uppercase font-bold leading-tight">EASIEST<br/>ENTRY</div>
                                <div className="text-[5px] mt-1 text-gray-400">TOUGHEST PROTECTION</div>
                                <div className="mt-4 w-16 h-24 bg-white rounded-lg mx-auto"></div>
                            </>
                        )}
                         {i === 3 && (
                            <>
                                <div className="bg-white/10 px-1 rounded text-[6px] mb-1">AD BLOCKER</div>
                                <div className="text-[8px] uppercase font-bold leading-tight">WE BLOCK<br/>ADS,</div>
                                <div className="text-[5px] mt-1 text-gray-400">TRACKERS, AND BAD VIBES.</div>
                                <div className="mt-4 w-16 h-24 bg-white rounded-lg mx-auto"></div>
                            </>
                        )}
                         {i === 4 && (
                            <>
                                <div className="text-[8px] uppercase font-bold leading-tight">WHAT<br/>HAPPENS IN<br/>HERE, STAYS<br/>IN HERE</div>
                                <div className="mt-4 w-16 h-24 bg-blue-900 rounded-lg mx-auto"></div>
                            </>
                        )}
                    </div>
                 </div>
             ))}
        </div>

        {/* About this app */}
        <div className="mt-4">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-semibold text-white">About this app</h2>
            <button><ArrowRightIcon /></button>
          </div>
          <p className="text-sm text-gray-300 mt-2 leading-relaxed">
            A browser that does more than load page, like keeping your privacy safe.
          </p>
        </div>

        {/* Chips */}
        <div className="flex flex-wrap gap-2 mt-6">
            <button className="px-4 py-1.5 rounded-full border border-gray-600 text-sm text-gray-300">Communication</button>
            <button className="px-4 py-1.5 rounded-full border border-gray-600 text-sm text-gray-300">Tools</button>
            <button className="px-4 py-1.5 rounded-full border border-gray-600 text-sm text-gray-300">Browsers</button>
        </div>

      </div>

      {/* Bottom Navigation */}
      <div className="fixed bottom-0 left-0 right-0 bg-[#1c1c1c] border-t border-gray-800 px-6 py-3 flex justify-between items-center z-20">
        <div className="flex flex-col items-center text-gray-500 space-y-1">
          <GameIcon />
          <span className="text-[10px]">Games</span>
        </div>
        <div className="flex flex-col items-center text-gray-500 space-y-1">
          <AppsIcon />
          <span className="text-[10px]">Apps</span>
        </div>
        <div className="flex flex-col items-center space-y-1">
           <div className="bg-blue-900/40 px-4 py-1 rounded-full flex justify-center items-center">
             <SearchIcon />
           </div>
          <span className="text-[10px] text-blue-300 font-medium">Search</span>
        </div>
        <div className="flex flex-col items-center text-gray-500 space-y-1">
          <BookIcon />
          <span className="text-[10px]">Books</span>
        </div>
        <div className="flex flex-col items-center text-gray-500 space-y-1">
           <UserIcon />
          <span className="text-[10px]">You</span>
        </div>
      </div>
    </div>
  );
}
