import React, { useState } from "react";
import { 
  Cpu, Zap, MessageSquare, Terminal, 
  Activity, Settings2, Database, ShieldAlert,
  Play, Save, Code, Server
} from "lucide-react";

const CustomAgentCreator = () => {
  const [engineType, setEngineType] = useState("stt-optimized");

  return (
    <div className="flex-1 bg-black p-8 min-h-screen overflow-y-auto custom-scrollbar">
      
      {/* --- HERO HEADER --- */}
      <div className="flex justify-between items-start mb-12">
        <div>
          <div className="flex items-center gap-3 mb-2">
            <div className="px-2 py-1 bg-red-500/10 border border-red-500/20 rounded text-[9px] font-black text-red-500 uppercase tracking-widest">In-House Engine</div>
            <div className="px-2 py-1 bg-gray-900 border border-gray-800 rounded text-[9px] font-black text-gray-500 uppercase tracking-widest">v1.0.4-Stable</div>
          </div>
          <h1 className="text-5xl font-black italic uppercase tracking-tighter text-white">
            Agent <span className="text-red-600">Architect</span>
          </h1>
          <p className="text-gray-600 text-[10px] font-black uppercase tracking-[0.4em] mt-4">
            Direct Hardware-to-Voice Neural Mapping
          </p>
        </div>
        <div className="flex gap-3">
           <button className="px-6 py-4 bg-gray-950 border border-gray-800 rounded-2xl text-[10px] font-black uppercase text-gray-500 hover:text-white transition-all flex items-center gap-2">
              <Terminal size={14}/> View Console
           </button>
           <button className="px-8 py-4 bg-red-600 rounded-2xl text-[10px] font-black uppercase text-white shadow-lg shadow-red-600/30 hover:scale-105 transition-all">
              Initialize Core
           </button>
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-12 gap-8">
        
        {/* --- LEFT: NEURAL PIPELINE (Visual Flow) --- */}
        <div className="xl:col-span-8 space-y-8">
          
          {/* STEP 1: STT (Speech to Text) */}
          <div className="bg-gray-900/20 border border-gray-800 p-8 rounded-[40px] relative overflow-hidden group">
            <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:opacity-10 transition-opacity">
              <Activity size={120} />
            </div>
            <h3 className="text-xs font-black uppercase text-white mb-8 flex items-center gap-3">
              <div className="w-6 h-6 bg-red-600 rounded flex items-center justify-center text-[10px]">01</div>
              STT Layer <span className="text-gray-600">(Faster-Whisper / DeepSpeech)</span>
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
               <div className="space-y-4">
                  <label className="text-[10px] font-black text-gray-500 uppercase ml-2 tracking-widest">Inference Model</label>
                  <select className="w-full bg-black border border-gray-800 p-4 rounded-2xl text-xs text-white outline-none focus:border-red-600 appearance-none">
                    <option>Whisper-Large-v3 (Quantized)</option>
                    <option>Faster-Whisper-Base</option>
                    <option>Nvidia Riva (Local)</option>
                  </select>
               </div>
               <div className="space-y-4">
                  <label className="text-[10px] font-black text-gray-500 uppercase ml-2 tracking-widest">Language Focus</label>
                  <div className="flex gap-2">
                    {['Urdu', 'English', 'Punjabi'].map(lang => (
                      <button key={lang} className="flex-1 py-3 bg-gray-950 border border-gray-800 rounded-xl text-[10px] font-black text-gray-400 hover:border-red-600 hover:text-white transition-all">{lang}</button>
                    ))}
                  </div>
               </div>
            </div>
          </div>

          {/* STEP 2: BRAIN (LLM) */}
          <div className="bg-gray-900/20 border border-gray-800 p-8 rounded-[40px]">
            <h3 className="text-xs font-black uppercase text-white mb-8 flex items-center gap-3">
              <div className="w-6 h-6 bg-blue-600 rounded flex items-center justify-center text-[10px]">02</div>
              LLM Core <span className="text-gray-600">(Ollama / vLLM Integration)</span>
            </h3>
            <div className="space-y-6">
              <div className="p-5 bg-black border border-gray-800 rounded-3xl flex items-center justify-between group hover:border-blue-500/30 transition-all">
                <div className="flex items-center gap-4">
                   <div className="w-10 h-10 bg-blue-600/10 rounded-xl flex items-center justify-center text-blue-500"><Server size={18}/></div>
                   <div><p className="text-xs font-black text-white italic">Llama-3-Haven-8B</p><p className="text-[9px] text-gray-600 uppercase font-bold tracking-tighter">Fine-tuned for Voice Interactions</p></div>
                </div>
                <button className="text-[10px] font-black text-blue-500 uppercase hover:underline">Config Params</button>
              </div>
              <textarea 
                className="w-full h-32 bg-black border border-gray-800 p-5 rounded-3xl text-xs text-gray-500 font-mono outline-none focus:border-blue-600 resize-none"
                placeholder="Set System Prompt for Internal Brain..."
                defaultValue="SYSTEM_PROMPT: You are HavenSync's internal Voice Node. Keep responses under 20 words to minimize latency."
              />
            </div>
          </div>

          {/* STEP 3: TTS (Text to Speech) */}
          <div className="bg-gray-900/20 border border-gray-800 p-8 rounded-[40px]">
            <h3 className="text-xs font-black uppercase text-white mb-8 flex items-center gap-3">
              <div className="w-6 h-6 bg-green-600 rounded flex items-center justify-center text-[10px]">03</div>
              TTS Engine <span className="text-gray-600">(Coqui / Bark / Custom)</span>
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
               <RangeBox label="Emotional Weight" value="65%" />
               <RangeBox label="Prosody / Speed" value="1.1x" />
               <RangeBox label="Pitch Shift" value="-2" />
            </div>
          </div>

        </div>

        {/* --- RIGHT: HARDWARE & PIPELINE STATS (Col 9-12) --- */}
        <div className="xl:col-span-4 space-y-8">
           
           {/* PIPELINE LATENCY PREDICTION */}
           <div className="bg-gradient-to-br from-gray-900 to-black border border-gray-800 p-8 rounded-[40px]">
              <h4 className="text-xs font-black uppercase text-gray-400 mb-8 flex items-center gap-2">
                 <Zap size={16} className="text-yellow-500" /> Latency Estimate
              </h4>
              <div className="space-y-6">
                 <LatencyMetric label="STT Capture" time="120ms" />
                 <LatencyMetric label="LLM Inference" time="240ms" />
                 <LatencyMetric label="TTS Synthesis" time="180ms" />
                 <div className="pt-6 border-t border-gray-800 flex justify-between items-end">
                    <p className="text-[10px] font-black text-gray-500 uppercase">Total E2E</p>
                    <p className="text-2xl font-black text-green-500 italic">540ms</p>
                 </div>
              </div>
           </div>

           {/* SERVER NODE MAPPING */}
           <div className="bg-gray-900/20 border border-gray-800 p-8 rounded-[40px]">
              <h4 className="text-xs font-black uppercase text-gray-400 mb-6 flex items-center gap-2">
                 <Database size={16} className="text-indigo-500" /> GPU Resource Mapping
              </h4>
              <div className="space-y-4">
                 <div className="p-4 bg-black rounded-2xl border border-gray-800">
                    <div className="flex justify-between text-[9px] font-black uppercase mb-2">
                       <span className="text-gray-500">VRAM Usage</span>
                       <span className="text-white">6.2GB / 12GB</span>
                    </div>
                    <div className="h-1.5 bg-gray-900 rounded-full overflow-hidden">
                       <div className="h-full bg-indigo-500 w-[55%]"></div>
                    </div>
                 </div>
                 <div className="flex items-center gap-3 p-4 bg-red-600/5 border border-red-500/10 rounded-2xl">
                    <ShieldAlert size={16} className="text-red-500" />
                    <p className="text-[9px] font-black text-red-500 uppercase leading-relaxed">
                       Caution: Local Inference may spike CPU during multi-call handling.
                    </p>
                 </div>
              </div>
           </div>

        </div>
      </div>
    </div>
  );
};

// UI COMPONENTS
const RangeBox = ({ label, value }) => (
  <div className="p-6 bg-black border border-gray-800 rounded-[30px] text-center">
    <p className="text-[10px] font-black text-gray-600 uppercase mb-3">{label}</p>
    <p className="text-xl font-black text-white italic mb-4">{value}</p>
    <div className="h-1 bg-gray-900 rounded-full overflow-hidden">
      <div className="h-full bg-red-600 w-1/2"></div>
    </div>
  </div>
);

const LatencyMetric = ({ label, time }) => (
  <div className="flex justify-between items-center text-[11px] font-bold">
    <span className="text-gray-600 uppercase tracking-tighter">{label}</span>
    <span className="text-white font-mono">{time}</span>
  </div>
);

export default CustomAgentCreator;