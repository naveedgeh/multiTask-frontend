import React, { useEffect } from "react";

const ProfileDrawer = ({ isOpen, onClose, user }) => {
  // Prevent background scrolling when drawer is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => { document.body.style.overflow = 'unset'; };
  }, [isOpen]);

  return (
    <>
      {/* Overlay / Backdrop */}
      <div 
        className={`fixed inset-0 bg-black/60 backdrop-blur-sm z-[100] transition-opacity duration-500 ease-in-out ${
          isOpen ? "opacity-100" : "opacity-0 pointer-events-none"
        }`}
        onClick={onClose}
      />

      {/* Drawer Panel */}
      <div className={`fixed right-0 top-0 h-screen w-[400px] bg-gray-900 border-l border-gray-800 z-[110] shadow-2xl transform transition-transform duration-500 ease-out ${
        isOpen ? "translate-x-0" : "translate-x-full"
      }`}>
        
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-800 bg-gray-900/50 sticky top-0 backdrop-blur-md z-10">
          <h2 className="text-lg font-bold text-white tracking-tight">User Profile</h2>
          <button 
            onClick={onClose}
            className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-gray-800 text-gray-400 hover:text-white transition-all"
          >
            <span className="text-2xl">&times;</span>
          </button>
        </div>

        {/* Content */}
        <div className="overflow-y-auto h-[calc(100vh-80px)] custom-scrollbar">
          {/* Hero Section */}
          <div className="flex flex-col items-center py-10 px-6 bg-gradient-to-b from-indigo-600/10 to-transparent">
            <div className="relative">
              <img 
                src={user?.avatar || "https://i.pravatar.cc/150"} 
                className="w-32 h-32 rounded-full object-cover border-4 border-gray-800 shadow-2xl"
                alt={user?.name}
              />
              <div className="absolute bottom-1 right-1 w-6 h-6 bg-green-500 border-4 border-gray-900 rounded-full"></div>
            </div>
            <h3 className="mt-5 text-xl font-bold text-white">{user?.name || "Guest User"}</h3>
            <p className="text-indigo-400 text-xs font-bold uppercase tracking-[0.2em] mt-1">
              {user?.type === 'group' ? 'Community Group' : 'Technical Professional'}
            </p>
          </div>

          {/* Details List */}
          <div className="px-6 pb-10 space-y-8">
            <section className="space-y-4">
              <h4 className="text-[10px] font-black text-gray-500 uppercase tracking-widest">About</h4>
              <p className="text-sm text-gray-400 leading-relaxed">
                Full-stack developer focused on React and React Native ecosystems. Currently working on client integrations and AI automation.
              </p>
            </section>

            <div className="grid gap-6">
              <InfoTile label="Email" value="naveed.ahmad@dev.com" icon="📧" />
              <InfoTile label="Phone" value="+92 300 1234567" icon="📱" />
              <InfoTile label="TimeZone" value="GMT+5 (Karachi)" icon="🌍" />
            </div>

            {/* Action Buttons */}
            <div className="pt-6 border-t border-gray-800 flex flex-col gap-3">
              <button className="w-full py-3 bg-gray-800 hover:bg-gray-700 text-white rounded-xl text-sm font-bold transition-all flex items-center justify-center gap-2">
                <span>💬</span> Send Direct Message
              </button>
              <button className="w-full py-3 bg-rose-600/10 hover:bg-rose-600 text-rose-500 hover:text-white rounded-xl text-sm font-bold transition-all border border-rose-500/20">
                Block Contact
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

const InfoTile = ({ label, value, icon }) => (
  <div className="flex items-center gap-4 group cursor-default">
    <div className="w-12 h-12 shrink-0 bg-gray-800 rounded-2xl flex items-center justify-center group-hover:bg-indigo-600 transition-all duration-300">
      <span className="text-xl">{icon}</span>
    </div>
    <div className="min-w-0">
      <p className="text-[10px] font-bold text-gray-500 uppercase tracking-tighter">{label}</p>
      <p className="text-sm text-gray-200 truncate font-medium">{value}</p>
    </div>
  </div>
);

export default ProfileDrawer;