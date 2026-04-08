import React, { useState } from "react";
import { 
  MessageCircle, X, Send, Smile, Settings, 
  Bot, User, Clock, MessageSquarePlus, Trash2, Layout, Move
} from "lucide-react";

const WidgetBuilder = () => {
  // 1. ALL-IN-ONE CONFIG STATE
  const [config, setConfig] = useState({
    primaryColor: "#4f46e5",
    botName: "HavenSync AI",
    welcomeMsg: "Hello! How can we help you today?",
    logo: "https://i.pravatar.cc/150?u=bot",
    position: "bottom-right", // Default Position
    // AI Settings
    aiPrompt: "You are a helpful support assistant for HavenSync. Be polite and concise.",
    // Human Support Settings
    isHumanEnabled: true,
    humanStartTime: "09:00",
    humanEndTime: "18:00",
    // Interactive Elements
    suggestedQuestions: ["How it works?", "Pricing", "Talk to Human"]
  });

  const [isPreviewOpen, setIsPreviewOpen] = useState(true);
  const [newQuestion, setNewQuestion] = useState("");

  // Position Mapping for Tailwind Classes
  const posClasses = {
    "bottom-right": "bottom-10 right-10 items-end flex-col",
    "bottom-left": "bottom-10 left-10 items-start flex-col",
    "top-right": "top-10 right-10 items-end flex-col-reverse",
    "top-left": "top-10 left-10 items-start flex-col-reverse",
  };

  const addQuestion = () => {
    if (newQuestion.trim() && config.suggestedQuestions.length < 5) {
      setConfig({ ...config, suggestedQuestions: [...config.suggestedQuestions, newQuestion] });
      setNewQuestion("");
    }
  };

  const removeQuestion = (index) => {
    setConfig({ 
      ...config, 
      suggestedQuestions: config.suggestedQuestions.filter((_, i) => i !== index) 
    });
  };

  return (
    <div className="flex h-screen bg-gray-950 text-white font-sans overflow-hidden">
      
      {/* LEFT SIDE: CONTROLS */}
      <div className="w-[820px] border-r border-gray-800 p-6 overflow-y-auto bg-gray-900/90 custom-scrollbar">
        <div className="flex items-center gap-2 mb-8">
            <Settings className="text-indigo-500 animate-spin-slow" size={20} />
            <h1 className="text-lg font-bold italic tracking-tighter uppercase">Widget Intelligence</h1>
        </div>

        <div className="space-y-8 pb-10">
          
          {/* SECTION 1: VISUALS & POSITION */}
          <section className="space-y-4">
            <h3 className="text-[11px] font-black text-indigo-400 uppercase tracking-[0.2em] flex items-center gap-2">
                <Layout size={14} /> Appearance & Layout
            </h3>
            <div className="bg-gray-800/40 p-4 rounded-2xl border border-gray-800 space-y-5">
                {/* Color & Name */}
                <div className="grid grid-cols-2 gap-4">
                    <div>
                        <label className="text-[10px] text-gray-500 block mb-2">Theme Color</label>
                        <div className="flex items-center gap-2 bg-gray-900 p-2 rounded-xl border border-gray-700">
                            <input type="color" value={config.primaryColor} onChange={(e) => setConfig({...config, primaryColor: e.target.value})} className="w-8 h-8 rounded-lg bg-transparent border-none cursor-pointer" />
                            <span className="text-[10px] font-mono">{config.primaryColor}</span>
                        </div>
                    </div>
                    <div>
                        <label className="text-[10px] text-gray-500 block mb-2">Bot Name</label>
                        <input type="text" value={config.botName} onChange={(e) => setConfig({...config, botName: e.target.value})} className="w-full bg-gray-900 border border-gray-700 p-2 rounded-xl text-xs outline-none focus:border-indigo-500" />
                    </div>
                </div>

                {/* Position Selector */}
                <div>
                    <label className="text-[10px] text-gray-500 block mb-2 flex items-center gap-1">
                        <Move size={10} /> Widget Position on Website
                    </label>
                    <div className="grid grid-cols-2 gap-2">
                        {Object.keys(posClasses).map((pos) => (
                            <button 
                                key={pos}
                                onClick={() => setConfig({...config, position: pos})}
                                className={`py-2 px-1 text-[9px] uppercase font-bold rounded-lg border transition-all ${
                                    config.position === pos 
                                    ? "bg-indigo-600 border-indigo-500 text-white" 
                                    : "bg-gray-900 border-gray-700 text-gray-500 hover:border-gray-500"
                                }`}
                            >
                                {pos.replace("-", " ")}
                            </button>
                        ))}
                    </div>
                </div>
            </div>
          </section>

          {/* SECTION 2: AI BRAIN */}
          <section className="space-y-4">
            <h3 className="text-[11px] font-black text-green-400 uppercase tracking-[0.2em] flex items-center gap-2">
                <Bot size={14} /> AI Behavior
            </h3>
            <div className="bg-gray-800/40 p-4 rounded-2xl border border-gray-800">
                <label className="text-[10px] text-gray-500 block mb-2">AI Instructions (System Prompt)</label>
                <textarea 
                    value={config.aiPrompt}
                    onChange={(e) => setConfig({...config, aiPrompt: e.target.value})}
                    className="w-full bg-gray-900 border border-gray-700 p-3 rounded-xl text-xs outline-none focus:border-green-500 h-20 resize-none"
                    placeholder="e.g. You are a helpful real estate agent..."
                />
            </div>
          </section>

          {/* SECTION 3: HUMAN AVAILABILITY */}
          <section className="space-y-4">
            <h3 className="text-[11px] font-black text-orange-400 uppercase tracking-[0.2em] flex items-center gap-2">
                <Clock size={14} /> Business Hours (Human)
            </h3>
            <div className="bg-gray-800/40 p-4 rounded-2xl border border-gray-800 space-y-4">
                <div className="flex items-center justify-between">
                    <span className="text-xs text-gray-300 font-medium">Enable Human Handover</span>
                    <label className="relative inline-flex items-center cursor-pointer">
                        <input type="checkbox" checked={config.isHumanEnabled} onChange={(e) => setConfig({...config, isHumanEnabled: e.target.checked})} className="sr-only peer" />
                        <div className="w-9 h-5 bg-gray-700 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-orange-500"></div>
                    </label>
                </div>
                <div className="grid grid-cols-2 gap-3">
                    <input type="time" value={config.humanStartTime} onChange={(e) => setConfig({...config, humanStartTime: e.target.value})} className="bg-gray-900 border border-gray-700 p-2 rounded-lg text-xs text-white" />
                    <input type="time" value={config.humanEndTime} onChange={(e) => setConfig({...config, humanEndTime: e.target.value})} className="bg-gray-900 border border-gray-700 p-2 rounded-lg text-xs text-white" />
                </div>
                <p className="text-[9px] text-gray-500 italic text-center">AI will reply automatically outside these hours.</p>
            </div>
          </section>

          {/* SECTION 4: QUICK ACTIONS */}
          <section className="space-y-4">
            <h3 className="text-[11px] font-black text-blue-400 uppercase tracking-[0.2em] flex items-center gap-2">
                <MessageSquarePlus size={14} /> Suggested Questions
            </h3>
            <div className="bg-gray-800/40 p-4 rounded-2xl border border-gray-800 space-y-4">
                <div className="flex gap-2">
                    <input type="text" value={newQuestion} onChange={(e) => setNewQuestion(e.target.value)} placeholder="Type question..." className="flex-1 bg-gray-900 border border-gray-700 p-2 rounded-lg text-xs outline-none" />
                    <button onClick={addQuestion} className="bg-indigo-600 px-3 rounded-lg hover:bg-indigo-500 active:scale-90 transition-transform font-bold">+</button>
                </div>
                <div className="flex flex-wrap gap-2">
                    {config.suggestedQuestions.map((q, i) => (
                        <div key={i} className="flex items-center gap-2 bg-gray-900 px-3 py-1.5 rounded-full border border-gray-700 text-[10px]">
                            <span>{q}</span>
                            <button onClick={() => removeQuestion(i)}><Trash2 size={10} className="text-red-400" /></button>
                        </div>
                    ))}
                </div>
            </div>
          </section>

          <button className="w-full py-4 bg-gradient-to-r from-indigo-600 to-purple-600 rounded-2xl font-black text-sm uppercase tracking-widest shadow-lg shadow-indigo-500/20 hover:brightness-110 active:scale-[0.98] transition-all">
            Save & Publish Script
          </button>

        </div>
      </div>

      {/* RIGHT SIDE: LIVE PREVIEW */}
      <div className="flex-1 relative bg-gray-950 flex items-center justify-center overflow-hidden">
        
        {/* Glow Effect */}
        <div className="absolute w-[600px] h-[600px] bg-indigo-600/10 blur-[150px] rounded-full"></div>

        <div className="z-10 text-center opacity-20 select-none">
            <h2 className="text-6xl font-black italic tracking-tighter">PREVIEW</h2>
            <p className="text-sm font-bold tracking-[0.5em] uppercase text-indigo-400">Website Canvas</p>
        </div>

        {/* DYNAMIC POSITIONING CONTAINER */}
        <div className={`fixed flex ${posClasses[config.position]} z-50 p-10 transition-all duration-700 ease-in-out h-full w-full pointer-events-none`}>
            
            {/* THE CHAT WINDOW */}
            {isPreviewOpen && (
                <div className="w-[380px] h-[580px] bg-white rounded-[32px] shadow-2xl flex flex-col overflow-hidden mb-6 border border-gray-100 pointer-events-auto animate-in fade-in zoom-in-95 duration-300">
                    <div style={{ backgroundColor: config.primaryColor }} className="p-6 text-white relative">
                        <div className="flex items-center gap-3">
                            <div className="w-12 h-12 rounded-2xl bg-white/20 backdrop-blur-md flex items-center justify-center overflow-hidden border border-white/10 shadow-inner">
                                <img src={config.logo} alt="bot" className="w-full h-full object-cover" />
                            </div>
                            <div>
                                <h4 className="font-bold text-base leading-tight flex items-center gap-2">
                                    {config.botName}
                                    {config.isHumanEnabled && <User size={12} className="opacity-60" />}
                                </h4>
                                <div className="flex items-center gap-1.5 mt-1">
                                    <span className="w-2 h-2 bg-green-400 rounded-full shadow-[0_0_8px_rgba(74,222,128,0.5)] animate-pulse"></span>
                                    <span className="text-[10px] font-black uppercase tracking-wider opacity-70">Online Now</span>
                                </div>
                            </div>
                        </div>
                        <button onClick={() => setIsPreviewOpen(false)} className="absolute top-6 right-6 opacity-60 hover:opacity-100"><X size={20} /></button>
                    </div>

                    <div className="flex-1 bg-gray-50 p-6 overflow-y-auto">
                        <div className="space-y-4">
                            <div className="flex justify-start">
                                <div className="bg-white border border-gray-200 p-4 rounded-3xl rounded-tl-none text-sm text-gray-700 shadow-sm max-w-[85%] leading-relaxed">
                                    {config.welcomeMsg}
                                </div>
                            </div>
                            {/* Suggested Questions in Preview */}
                            <div className="flex flex-col items-start gap-2 pt-2">
                                {config.suggestedQuestions.map((q, i) => (
                                    <button key={i} className="text-[11px] py-2 px-4 border border-gray-200 rounded-2xl bg-white text-gray-600 shadow-sm hover:shadow-md transition-all font-semibold hover:-translate-y-0.5" style={{ borderLeft: `4px solid ${config.primaryColor}` }}>
                                        {q}
                                    </button>
                                ))}
                            </div>
                        </div>
                    </div>

                    <div className="p-4 bg-white border-t border-gray-100">
                        <div className="flex items-center gap-2 bg-gray-100 p-2 rounded-2xl border border-transparent focus-within:bg-white focus-within:border-gray-200 transition-all">
                            <button className="p-2 text-gray-400 hover:text-indigo-500"><Smile size={20} /></button>
                            <input type="text" placeholder="Type a message..." className="flex-1 bg-transparent border-none outline-none text-sm text-gray-800 p-1" />
                            <button style={{ backgroundColor: config.primaryColor }} className="p-2.5 rounded-xl text-white shadow-lg active:scale-90 transition-all">
                                <Send size={18} />
                            </button>
                        </div>
                        <p className="text-center text-[9px] font-black text-gray-300 uppercase mt-4 tracking-[0.2em]">Powered by HavenSync</p>
                    </div>
                </div>
            )}

            {/* THE BUBBLE */}
            <button 
                onClick={() => setIsPreviewOpen(!isPreviewOpen)}
                style={{ backgroundColor: config.primaryColor }}
                className="w-16 h-16 rounded-[24px] shadow-2xl flex items-center justify-center text-white hover:scale-110 active:scale-95 transition-all shadow-indigo-500/30 pointer-events-auto"
            >
                {isPreviewOpen ? <X size={28} /> : <MessageCircle size={28} />}
            </button>
        </div>
      </div>
    </div>
  );
};

export default WidgetBuilder;