import React, { useState } from "react";
import { Mic, Radio, Sliders, Activity, Layers, Database, Play, Cpu, Sparkles } from "lucide-react";

const CustomVoiceUX = () => {
  const [isRecording, setIsRecording] = useState(false);

  return (
    <div className="flex-1 bg-black p-8 min-h-screen overflow-y-auto custom-scrollbar">
      {/* Top Status Bar */}
      <div className="flex justify-between items-center mb-10">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-orange-500/20 rounded-lg text-orange-500 animate-pulse"><Radio size={18} /></div>
          <span className="text-[10px] font-black uppercase tracking-[0.3em] text-gray-500">Node Status: <span className="text-white">Active</span></span>
        </div>
        <div className="flex items-center gap-4 text-right">
          <div>
             <p className="text-[9px] font-black text-gray-600 uppercase">Inference Latency</p>
             <p className="text-xs font-black text-green-500 italic">85ms</p>
          </div>
          <div className="w-12 h-12 rounded-2xl bg-gray-900 border border-gray-800 flex items-center justify-center text-orange-500"><Cpu size={20} /></div>
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-12 gap-8">
        {/* Voice Selection */}
        <div className="xl:col-span-4 space-y-6">
          <section className="bg-gray-900/30 border border-gray-800/50 p-6 rounded-[35px]">
            <h3 className="text-xs font-black uppercase italic text-white mb-6">Voice Library</h3>
            <div className="space-y-3">
              <div className="p-4 rounded-2xl border bg-orange-600 border-orange-400 text-white shadow-lg shadow-orange-600/20">
                <p className="text-[11px] font-black uppercase">Aisha - Urdu</p>
                <p className="text-[9px] font-bold opacity-70">Natural / Local</p>
              </div>
              <div className="p-4 rounded-2xl border border-gray-800 bg-gray-950 text-gray-400">
                <p className="text-[11px] font-black uppercase">Zain - Punjabi</p>
                <p className="text-[9px] font-bold">Formal / Clear</p>
              </div>
            </div>
          </section>

          {/* Visualizer */}
          <section className="bg-gradient-to-t from-orange-600/10 to-transparent border border-orange-500/10 p-8 rounded-[40px] text-center">
             <div className="h-20 flex items-center justify-center gap-1 mb-6">
                {[...Array(10)].map((_, i) => (
                   <div key={i} className={`w-1.5 rounded-full bg-orange-500 ${isRecording ? 'animate-bounce' : 'h-2 opacity-20'}`} style={{ animationDelay: `${i * 0.1}s` }}></div>
                ))}
             </div>
             <button onClick={() => setIsRecording(!isRecording)} className={`w-full py-4 rounded-2xl font-black text-[11px] uppercase transition-all ${isRecording ? 'bg-red-600' : 'bg-white text-black'}`}>
               {isRecording ? "Stop Intercept" : "Listen & Test"}
             </button>
          </section>
        </div>

        {/* Engine Settings */}
        <div className="xl:col-span-8 space-y-8">
           <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="bg-gray-900/30 border border-gray-800 p-8 rounded-[40px]">
                 <h4 className="text-[11px] font-black uppercase text-white mb-6 flex items-center gap-2"><Sparkles size={14} className="text-orange-500"/> Synthesis</h4>
                 <div className="space-y-4">
                    <div className="h-1 bg-gray-800 rounded-full"><div className="w-[82%] h-full bg-orange-500"></div></div>
                    <p className="text-[10px] font-black text-gray-500 uppercase">Stability: 82%</p>
                 </div>
              </div>
              <div className="bg-gray-900/30 border border-gray-800 p-8 rounded-[40px]">
                 <h4 className="text-[11px] font-black uppercase text-white mb-6 flex items-center gap-2"><Layers size={14} className="text-blue-500"/> Model Layer</h4>
                 <div className="p-4 bg-black rounded-xl border border-gray-800 text-[10px] text-gray-500 font-mono">Llama-3-70B-Turbo</div>
              </div>
           </div>
           <div className="bg-gray-900/30 border border-gray-800 p-8 rounded-[40px]">
              <h4 className="text-[11px] font-black uppercase text-white mb-4">System Personality</h4>
              <textarea className="w-full h-32 bg-black border border-gray-800 p-4 rounded-2xl text-xs text-gray-400 outline-none focus:border-orange-500 resize-none" defaultValue="You are HavenSync AI..." />
           </div>
        </div>
      </div>
    </div>
  );
};

export default CustomVoiceUX;