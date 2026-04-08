import React, { useState } from "react";
import { Search, Mic, Plus, Settings2, Sliders, Play, Save } from "lucide-react";

const AIVoiceModule = () => {
  const [selectedAgent, setSelectedAgent] = useState(null);
  
  const agents = [
    { id: "1", name: "Haven AI - Support", voice: "ElevenLabs Serena", model: "GPT-4" },
    { id: "2", name: "Haven AI - Sales", voice: "Vapi British Male", model: "GPT-3.5" },
  ];

  return (
    <div className="flex flex-1 overflow-hidden bg-gray-950">
      
      {/* COLUMN 2: AGENTS LIST */}
      <aside className="w-80 border-r border-gray-900 bg-gray-900/20 flex flex-col shrink-0">
        <div className="p-6">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-[10px] font-black uppercase tracking-widest text-gray-500 italic">AI Voice Agents</h2>
            <button className="p-1.5 bg-indigo-600 rounded-lg text-white"><Plus size={14}/></button>
          </div>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-700" size={14} />
            <input type="text" placeholder="Search agents..." className="w-full bg-gray-950 border border-gray-800 p-2.5 pl-10 rounded-xl text-xs outline-none text-white focus:border-indigo-500" />
          </div>
        </div>

        <div className="flex-1 overflow-y-auto px-3">
          {agents.map(agent => (
            <button 
              key={agent.id}
              onClick={() => setSelectedAgent(agent)}
              className={`w-full flex items-center p-4 mb-2 rounded-[25px] border transition-all ${selectedAgent?.id === agent.id ? "bg-indigo-600/10 border-indigo-500/30" : "border-transparent hover:bg-gray-900"}`}
            >
              <div className="w-10 h-10 rounded-2xl bg-gray-950 border border-gray-800 flex items-center justify-center text-indigo-500 shadow-xl">
                <Mic size={18} />
              </div>
              <div className="ml-3 text-left">
                <p className="text-[11px] font-black text-gray-200">{agent.name}</p>
                <p className="text-[9px] text-gray-600 font-bold uppercase">{agent.voice}</p>
              </div>
            </button>
          ))}
        </div>
      </aside>

      {/* COLUMN 3: CONFIGURATION PAGE */}
      <main className="flex-1 overflow-y-auto p-10 custom-scrollbar">
        {selectedAgent ? (
          <div className="max-w-4xl mx-auto space-y-10 animate-in fade-in duration-500">
            {/* Header Area */}
            <div className="flex justify-between items-end border-b border-gray-900 pb-8">
               <div>
                  <h1 className="text-3xl font-black italic uppercase text-white tracking-tighter">{selectedAgent.name}</h1>
                  <p className="text-indigo-500 text-[10px] font-black uppercase tracking-widest mt-2">Active Voice Agent</p>
               </div>
               <button className="flex items-center gap-2 px-6 py-3 bg-indigo-600 rounded-xl text-[10px] font-black uppercase tracking-widest text-white shadow-lg shadow-indigo-600/30">
                  <Save size={16}/> Save Changes
               </button>
            </div>

            {/* Config Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
               {/* Voice Settings Card */}
               <div className="bg-gray-900/50 border border-gray-800 p-8 rounded-[40px]">
                  <h3 className="text-xs font-black uppercase text-gray-400 mb-6 flex items-center gap-2">
                     <Settings2 size={14}/> LLM Model & Prompt
                  </h3>
                  <textarea 
                    className="w-full h-40 bg-gray-950 border border-gray-800 p-4 rounded-2xl text-[11px] text-gray-400 outline-none focus:border-indigo-500 resize-none"
                    placeholder="Enter System Prompt (e.g. You are a helpful assistant...)"
                  />
               </div>

               {/* Voice Engine Card */}
               <div className="bg-gray-900/50 border border-gray-800 p-8 rounded-[40px]">
                  <h3 className="text-xs font-black uppercase text-gray-400 mb-6 flex items-center gap-2">
                     <Sliders size={14}/> Voice Parameters
                  </h3>
                  <div className="space-y-6">
                     <div className="space-y-2">
                        <div className="flex justify-between text-[10px] font-black text-gray-600 uppercase"><span>Stability</span><span>60%</span></div>
                        <input type="range" className="w-full accent-indigo-600" />
                     </div>
                     <button className="w-full py-4 bg-gray-950 border border-gray-800 rounded-2xl flex items-center justify-center gap-2 text-[10px] font-black uppercase text-white hover:bg-gray-900">
                        <Play size={14} fill="white"/> Test Sample Voice
                     </button>
                  </div>
               </div>
            </div>
          </div>
        ) : (
          <div className="h-full flex items-center justify-center opacity-10">
            <h1 className="text-6xl font-black italic uppercase tracking-[0.5em]">AI CORE</h1>
          </div>
        )}
      </main>
    </div>
  );
};

export default AIVoiceModule;