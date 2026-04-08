import React, { useState } from "react";
import { Search, Smartphone, Laptop, Send, Hash } from "lucide-react";

const VisitorModule = () => {
  const [selectedVisitor, setSelectedVisitor] = useState(null);
  const visitors = [
    { id: "v1", ip: "192.168.1.45", loc: "Lahore, PK", device: "Desktop" },
    { id: "v2", ip: "103.25.1.10", loc: "Karachi, PK", device: "Mobile" },
  ];

  return (
    <div className="flex flex-1 overflow-hidden">
      {/* COLUMN 2: SECONDARY SIDEBAR (Visitors List) */}
      <aside className="w-80 border-r border-gray-900 bg-gray-950/40 flex flex-col shrink-0">
        <div className="p-6">
          <h2 className="text-[10px] font-black uppercase tracking-widest text-gray-500 mb-6 italic">Live Website Traffic</h2>
          <div className="relative group">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-700 group-focus-within:text-indigo-500" size={14} />
            <input type="text" placeholder="Search IP..." className="w-full bg-gray-950 border border-gray-800 p-2.5 pl-10 rounded-xl text-xs outline-none focus:border-indigo-500 transition-all text-white" />
          </div>
        </div>

        <div className="flex-1 overflow-y-auto px-3 pb-6 custom-scrollbar">
          {visitors.map(v => (
            <button key={v.id} onClick={() => setSelectedVisitor(v)} className={`w-full flex items-center p-4 mb-1 rounded-[25px] transition-all text-left border ${selectedVisitor?.id === v.id ? "bg-green-600/10 border-green-500/20 shadow-lg" : "border-transparent hover:bg-gray-900/50"}`}>
               <div className={`w-10 h-10 rounded-2xl flex items-center justify-center shrink-0 border ${selectedVisitor?.id === v.id ? "bg-green-600/20 border-green-500/30 text-green-400" : "bg-gray-950 border-gray-800 text-gray-500"}`}>
                  {v.device === 'Mobile' ? <Smartphone size={16}/> : <Laptop size={16}/>}
               </div>
               <div className="ml-3 overflow-hidden">
                  <p className="text-[11px] font-black text-gray-200 truncate">{v.ip}</p>
                  <p className="text-[9px] text-gray-600 font-bold uppercase mt-1">{v.loc}</p>
               </div>
            </button>
          ))}
        </div>
      </aside>

      {/* COLUMN 3: CHAT INTERFACE */}
      <section className="flex-1 flex flex-col bg-gray-950">
        {selectedVisitor ? (
          <div className="flex flex-col h-full animate-in fade-in duration-500">
            <header className="h-24 border-b border-gray-900 flex items-center px-10">
              <div>
                <h3 className="font-black italic text-white uppercase tracking-tighter text-xl">Intercepting: {selectedVisitor.ip}</h3>
                <span className="text-[9px] text-green-500 font-black uppercase tracking-widest animate-pulse">● Live Tracking</span>
              </div>
            </header>
            <div className="flex-1 p-10 overflow-y-auto flex flex-col justify-end">
               <div className="bg-gray-900 p-4 rounded-2xl rounded-bl-none text-xs text-gray-400 self-start border border-gray-800 mb-4">Hello! I am browsing the pricing page.</div>
            </div>
            <div className="p-6">
               <div className="bg-gray-900 border border-gray-800 rounded-[30px] p-2 flex items-center gap-2 focus-within:border-green-500 transition-all">
                  <input type="text" placeholder="Type a message to visitor..." className="flex-1 bg-transparent outline-none text-sm px-4 text-white" />
                  <button className="bg-green-600 p-3 rounded-full text-white shadow-lg shadow-green-600/30 hover:scale-105 transition-all"><Send size={18}/></button>
               </div>
            </div>
          </div>
        ) : (
          <div className="flex-1 flex items-center justify-center flex-col opacity-10">
            <h1 className="text-6xl font-black italic uppercase tracking-[1em]">VISITORS</h1>
            <p className="mt-4 font-black uppercase tracking-[0.5em]">Select an active session to monitor</p>
          </div>
        )}
      </section>
    </div>
  );
};

export default VisitorModule;