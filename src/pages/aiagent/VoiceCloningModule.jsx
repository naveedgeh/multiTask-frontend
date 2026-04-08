import React, { useState } from "react";
import { Mic, Play, Save, RefreshCw, Volume2, Shield, Plus, Info } from "lucide-react";

const VoiceCloningModule = () => {
  const [step, setStep] = useState(1);
  const [isRecording, setIsRecording] = useState(false);

  return (
    <div className="flex-1 bg-black p-10 min-h-screen overflow-y-auto custom-scrollbar">
      {/* HEADER */}
      <div className="flex justify-between items-end mb-12 border-b border-gray-900 pb-8">
        <div>
          <h1 className="text-4xl font-black italic uppercase text-white tracking-tighter">
            Voice <span className="text-yellow-500">Cloning</span>
          </h1>
          <p className="text-gray-500 text-[10px] font-black uppercase tracking-[0.4em] mt-3">
            Generate High-Fidelity Custom Voice Models
          </p>
        </div>
        <div className="flex gap-4">
          <div className="bg-gray-900 px-4 py-2 rounded-xl border border-gray-800">
             <p className="text-[9px] text-gray-600 font-black uppercase">GPU Status</p>
             <p className="text-[11px] text-green-500 font-bold italic">Ready for Training</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
        
        {/* LEFT: CLONING STEPS */}
        <div className="lg:col-span-2 space-y-8">
          <div className="bg-gray-900/40 border border-gray-800 p-10 rounded-[40px] relative overflow-hidden">
            {/* Step Indicators */}
            <div className="flex items-center gap-4 mb-10">
               {[1, 2, 3].map(s => (
                 <div key={s} className={`h-1 flex-1 rounded-full ${step >= s ? 'bg-yellow-500' : 'bg-gray-800'}`}></div>
               ))}
            </div>

            {step === 1 && (
              <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 text-center">
                <div className="w-24 h-24 bg-yellow-500/10 rounded-[35px] mx-auto flex items-center justify-center text-yellow-500 mb-6 border border-yellow-500/20">
                  <Mic size={40} className={isRecording ? "animate-pulse" : ""} />
                </div>
                <h2 className="text-xl font-black text-white uppercase italic mb-4">Record Your Voice</h2>
                <p className="text-gray-500 text-xs max-w-sm mx-auto mb-10 leading-relaxed font-medium">
                  Please read the text below clearly. We need at least 60 seconds of high-quality audio for a perfect clone.
                </p>
                <div className="bg-black/50 p-8 rounded-3xl border border-gray-800 mb-10 italic text-gray-400 text-sm font-serif">
                  "Hello, I am setting up my proprietary AI voice for HavenSync. This voice will be used to assist customers and handle support queries with a natural, local tone."
                </div>
                <button 
                  onClick={() => {setIsRecording(!isRecording); if(isRecording) setStep(2);}}
                  className={`px-12 py-4 rounded-2xl font-black text-[11px] uppercase tracking-widest transition-all ${isRecording ? 'bg-red-600 text-white shadow-lg shadow-red-600/20' : 'bg-white text-black hover:bg-gray-200'}`}
                >
                  {isRecording ? "Stop & Process" : "Start Recording"}
                </button>
              </div>
            )}

            {step === 2 && (
              <div className="animate-in fade-in zoom-in-95 duration-500 text-center py-10">
                <div className="w-20 h-20 border-4 border-yellow-500 border-t-transparent rounded-full mx-auto animate-spin mb-8"></div>
                <h2 className="text-xl font-black text-white uppercase italic mb-2">Training in Progress</h2>
                <p className="text-gray-500 text-[10px] font-black uppercase tracking-widest">Extracting Phonemes • 42% Complete</p>
                <button onClick={() => setStep(3)} className="mt-10 text-[10px] font-black text-gray-700 uppercase hover:text-white transition-all">Skip to Preview (Demo Only)</button>
              </div>
            )}

            {step === 3 && (
              <div className="animate-in fade-in slide-in-from-top-4 duration-500">
                <h2 className="text-xl font-black text-white uppercase italic mb-8 flex items-center gap-3">
                  <Play size={20} className="text-yellow-500" /> Preview Generated Voice
                </h2>
                <div className="space-y-4">
                  {[1, 2].map(i => (
                    <div key={i} className="flex items-center justify-between p-6 bg-black border border-gray-800 rounded-3xl group hover:border-yellow-500/30 transition-all">
                       <div className="flex items-center gap-4">
                          <div className="w-10 h-10 bg-gray-900 rounded-xl flex items-center justify-center text-yellow-500"><Volume2 size={18}/></div>
                          <div><p className="text-xs font-black text-white italic">Sample Clone 0{i}</p><p className="text-[9px] text-gray-600 uppercase">98% Similarity Match</p></div>
                       </div>
                       <div className="flex gap-2">
                          <button className="p-2 bg-gray-900 rounded-lg text-gray-400 hover:text-white transition-colors"><Play size={14}/></button>
                          <button onClick={() => setStep(1)} className="p-2 bg-gray-900 rounded-lg text-gray-400 hover:text-red-500 transition-colors"><RefreshCw size={14}/></button>
                       </div>
                    </div>
                  ))}
                </div>
                <button className="w-full mt-10 py-5 bg-yellow-600 rounded-[25px] text-[11px] font-black uppercase text-white shadow-xl shadow-yellow-600/20 hover:scale-[1.02] transition-all">Deploy to Voice Hub</button>
              </div>
            )}
          </div>
        </div>

        {/* RIGHT: REQUIREMENTS & SAFETY */}
        <div className="space-y-8">
          <div className="bg-gray-900/40 border border-gray-800 p-8 rounded-[40px]">
             <h3 className="text-xs font-black uppercase text-gray-400 mb-6 flex items-center gap-2">
                <Info size={14} className="text-yellow-500" /> Training Requirements
             </h3>
             <ul className="space-y-4">
                <RequirementItem label="Quiet Environment" active={true} />
                <RequirementItem label="External Microphone" active={true} />
                <RequirementItem label="60s Minimum Audio" active={false} />
                <RequirementItem label="Steady Tone" active={false} />
             </ul>
          </div>

          <div className="bg-gradient-to-br from-blue-900/20 to-gray-900 border border-blue-500/20 p-8 rounded-[40px]">
             <Shield className="text-blue-500 mb-4" size={28} />
             <h4 className="text-sm font-black text-white uppercase italic">Security Protocol</h4>
             <p className="text-[10px] text-gray-500 mt-2 leading-relaxed font-medium">
               Voice data is encrypted and used only for your private model. We never store raw audio after training is finalized.
             </p>
          </div>
        </div>

      </div>
    </div>
  );
};

const RequirementItem = ({ label, active }) => (
  <div className="flex items-center justify-between">
    <span className="text-[11px] font-bold text-gray-500 uppercase">{label}</span>
    <div className={`w-2 h-2 rounded-full ${active ? 'bg-green-500 shadow-[0_0_8px_rgba(34,197,94,0.5)]' : 'bg-gray-800'}`}></div>
  </div>
);

export default VoiceCloningModule;