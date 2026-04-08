import React, { useState } from "react";
import { 
  Settings, Mic, MessageSquare, Save, Play, 
  Volume2, FastForward, Sliders, Info, Shield,
  Zap, Headphones, Globe
} from "lucide-react";

const VapiAgentCreator = () => {
  const [activeTab, setActiveTab] = useState("voice");

  return (
    <div className="flex-1 bg-black p-8 min-h-screen overflow-y-auto custom-scrollbar">
      
      {/* HEADER SECTION */}
      <div className="flex justify-between items-end mb-10 border-b border-gray-900 pb-8">
        <div>
          <h1 className="text-4xl font-black italic uppercase text-white tracking-tighter">
            Vapi <span className="text-purple-500">Agent Studio</span>
          </h1>
          <p className="text-gray-600 text-[10px] font-black uppercase tracking-[0.4em] mt-3">
            Ultra-Low Latency Voice Pipeline Configuration
          </p>
        </div>
        <div className="flex gap-4">
           <button className="px-6 py-3 bg-gray-900 border border-gray-800 rounded-xl text-[10px] font-black uppercase text-gray-400">Preview Voice</button>
           <button className="px-8 py-3 bg-purple-600 rounded-xl text-[10px] font-black uppercase text-white shadow-lg shadow-purple-600/20">Deploy Agent</button>
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-12 gap-8">
        
        {/* LEFT NAV: CONFIG TABS */}
        <div className="xl:col-span-3 space-y-2">
          <ConfigTab active={activeTab === "voice"} label="Audio & Voice" icon={<Volume2 size={16}/>} onClick={() => setActiveTab("voice")} />
          <ConfigTab active={activeTab === "model"} label="LLM Logic" icon={<MessageSquare size={16}/>} onClick={() => setActiveTab("model")} />
          <ConfigTab active={activeTab === "pipeline"} label="Vapi Pipeline" icon={<Zap size={16}/>} onClick={() => setActiveTab("pipeline")} />
        </div>

        {/* RIGHT: DYNAMIC SETTINGS AREA */}
        <div className="xl:col-span-9 bg-gray-900/20 border border-gray-800 rounded-[40px] p-10">
          
          {activeTab === "voice" && (
            <div className="space-y-10 animate-in fade-in slide-in-from-bottom-4 duration-300">
               {/* VOICE SELECTION */}
               <section>
                  <h3 className="text-xs font-black uppercase text-white mb-6 flex items-center gap-2 text-purple-400">
                    <Headphones size={14}/> Voice Provider Settings
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-3">
                      <label className="text-[10px] font-black text-gray-500 uppercase ml-2">Provider</label>
                      <select className="w-full bg-black border border-gray-800 p-4 rounded-2xl text-xs text-white outline-none focus:border-purple-500">
                        <option>ElevenLabs (Deep-Sync)</option>
                        <option>Play.ht (Turbo)</option>
                        <option>OpenAI (Standard)</option>
                      </select>
                    </div>
                    <div className="space-y-3">
                      <label className="text-[10px] font-black text-gray-500 uppercase ml-2">Voice ID</label>
                      <input type="text" placeholder="e.g. p0iuy2..." className="w-full bg-black border border-gray-800 p-4 rounded-2xl text-xs text-white outline-none focus:border-purple-500 font-mono" />
                    </div>
                  </div>
               </section>

               {/* AUDIO ADVANCED TUNING */}
               <section className="pt-10 border-t border-gray-800">
                  <h3 className="text-xs font-black uppercase text-white mb-8 flex items-center gap-2">
                    <Sliders size={14} className="text-blue-500"/> Audio Latency Control
                  </h3>
                  <div className="space-y-8">
                     <RangeInput label="Stability" value="0.75" desc="Higher = consistent tone, Lower = more emotional" />
                     <RangeInput label="Similarity Boost" value="0.5" desc="Strength of the voice clone identity" />
                     <RangeInput label="Silence Timeout" value="400ms" desc="How long to wait before AI starts speaking" />
                  </div>
               </section>
            </div>
          )}

          {activeTab === "pipeline" && (
            <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-300">
               <div className="bg-purple-950/10 border border-purple-500/20 p-8 rounded-[30px]">
                  <h4 className="text-[11px] font-black text-purple-400 uppercase italic mb-3">Vapi Webhook Endpoint</h4>
                  <div className="p-4 bg-black rounded-xl border border-gray-800 font-mono text-[10px] text-gray-500 break-all">
                    https://api.vapi.ai/agent/your-agent-id
                  </div>
               </div>
               <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <ToggleButton label="Ambient Noise Reduction" active={true} />
                  <ToggleButton label="Enable Interruption" active={true} />
                  <ToggleButton label="Call Recording" active={false} />
                  <ToggleButton label="Sentiment Analysis" active={true} />
               </div>
            </div>
          )}

        </div>
      </div>
    </div>
  );
};

// HELPER COMPONENTS
const ConfigTab = ({ active, label, icon, onClick }) => (
  <button onClick={onClick} className={`w-full flex items-center gap-4 p-5 rounded-2xl transition-all border ${active ? 'bg-purple-600 border-purple-400 text-white shadow-lg shadow-purple-600/20' : 'bg-transparent border-transparent text-gray-500 hover:bg-gray-900'}`}>
    {icon}
    <span className="text-[11px] font-black uppercase tracking-widest">{label}</span>
  </button>
);

const RangeInput = ({ label, value, desc }) => (
  <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-center">
    <div>
      <p className="text-[11px] font-black text-white uppercase">{label}</p>
      <p className="text-[9px] text-gray-600 uppercase font-bold">{desc}</p>
    </div>
    <div className="md:col-span-2 flex items-center gap-4">
      <div className="flex-1 h-1 bg-gray-800 rounded-full overflow-hidden">
        <div className="h-full bg-purple-500" style={{ width: '70%' }}></div>
      </div>
      <span className="text-[10px] font-mono text-gray-400">{value}</span>
    </div>
  </div>
);

const ToggleButton = ({ label, active }) => (
  <div className="flex items-center justify-between p-5 bg-black border border-gray-800 rounded-2xl group hover:border-purple-500/30 transition-all">
    <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest group-hover:text-white">{label}</span>
    <div className={`w-10 h-5 rounded-full p-1 transition-all ${active ? 'bg-purple-600' : 'bg-gray-800'}`}>
      <div className={`w-3 h-3 bg-white rounded-full transition-all ${active ? 'ml-5' : 'ml-0'}`}></div>
    </div>
  </div>
);

export default VapiAgentCreator;