import React, { useState } from "react";
import { Send, Smile, Paperclip, X } from "lucide-react";

const WidgetUI = () => {
  const [message, setMessage] = useState("");
const handleSendMessage = () => {
  if (!message.trim()) return;

  // 1. Console mein dikhao ke message ja raha hai
  console.log("%c [WIDGET]: Sending message...", "color: #4f46e5; font-weight: bold;");
  console.log("Message Content:", message);
alert("Function Triggered! Sending message: " + message);
  // 2. Parent Window (Dashboard) ko message bhejo
  window.parent.postMessage({
    type: 'CHARTY_NEW_MESSAGE',
    text: message,
    visitor: 'Naveed (Guest)',
    time: new Date().toLocaleTimeString()
  }, "*"); // "*" ka matlab hai kisi bhi origin ko bhej do (Testing ke liye)

  setMessage(""); // Input khali kar do
};
  return (
    <div className="h-screen w-full bg-white flex flex-col font-sans overflow-hidden">
      {/* Header - Iska color aap dynamic bhi kar sakte hain */}
      <div className="bg-indigo-600 p-5 text-white shadow-lg flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-white/20 backdrop-blur-md flex items-center justify-center border border-white/10">
            <span className="font-black italic text-lg text-white">C</span>
          </div>
          <div>
            <h4 className="font-bold text-sm leading-tight text-white">Charty Support</h4>
            <div className="flex items-center gap-1.5 mt-0.5">
              <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></span>
              <span className="text-[10px] font-bold uppercase tracking-wider opacity-80 text-white">Online</span>
            </div>
          </div>
        </div>
      </div>

      {/* Chat Area */}
      <div className="flex-1 bg-gray-50 p-4 overflow-y-auto space-y-4 custom-scrollbar">
        {/* Bot Message */}
        <div className="flex justify-start">
          <div className="bg-white border border-gray-200 p-3 rounded-2xl rounded-tl-none text-xs text-gray-700 shadow-sm max-w-[85%] leading-relaxed">
            Hello! Naveed here. How can I help you with your project today?
          </div>
        </div>
      </div>

      {/* Input Field */}
      <div className="p-3 bg-white border-t border-gray-100">
        <div className="flex items-center gap-2 bg-gray-100 p-2 rounded-xl border border-gray-200 focus-within:border-indigo-400 transition-all">
          <button className="p-1.5 text-gray-400 hover:text-indigo-600 transition-colors">
            <Smile size={18} />
          </button>
          <input 
            type="text" 
            placeholder="Type your message..." 
            className="flex-1 bg-transparent border-none outline-none text-xs text-gray-800 p-1"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
          />
          <button onClick={handleSendMessage} className="bg-indigo-600 p-2 rounded-lg text-white shadow-md hover:bg-indigo-700 active:scale-95 transition-all">
            <Send size={16} />
          </button>
        </div>
        <p className="text-center text-[8px] font-black text-gray-300 uppercase mt-3 tracking-[0.2em]">Powered by Charty</p>
      </div>
    </div>
  );
};

export default WidgetUI;