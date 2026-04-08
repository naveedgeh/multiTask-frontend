import React, { useState, useEffect, useRef } from "react";
import { useParams, useLocation } from "react-router-dom";
import { 
  Bold, Italic, Underline, Code, Link, Smile, 
  Send, Plus, Phone, MoreVertical, Hash, 
  Terminal, Eraser, Image, FileText, Mic,
  Search, User, Ban, Trash2, Reply, Copy, X, Edit3, Check
} from "lucide-react";
import ProfileDrawer from "../../components/profile/ProfileDrawer";

// --- YOUR ORIGINAL CONTACT DATA ---
const contacts = [
  { id: 1, name: "Naveed Ahmad", avatar: "https://i.pravatar.cc/150?img=1", type: "user", status: "Online" },
  { id: 2, name: "Ali Khan", avatar: "https://i.pravatar.cc/150?img=2", type: "user", status: "Last seen 2h ago" },
  { id: 3, name: "Developers Group", avatar: "https://i.pravatar.cc/150?img=4", type: "group", members: 12 },
];

const MessagePage = () => {
  const { id } = useParams();
  const { pathname } = useLocation();
  
  // --- ALL STATES (OLD + NEW) ---
  const [showMenu, setShowMenu] = useState(false);
  const [showPlusMenu, setShowPlusMenu] = useState(false);
  const [showEmojiPicker, setShowEmojiPicker] = useState(false);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [isAiTyping, setIsAiTyping] = useState(false);
  
  // Message Logic States
  const [messages, setMessages] = useState([
    { id: 1, text: "Yaar, check this new editor out!", isOwn: false, html: "Yaar, check this new editor out!" },
  ]);
  const [replyTo, setReplyTo] = useState(null);
  const [editingMessage, setEditingMessage] = useState(null);

  const editorRef = useRef(null);
  const menuRef = useRef(null);
  const plusMenuRef = useRef(null);
  const emojiRef = useRef(null);
  const scrollRef = useRef(null);

  const isAI = id === "ai-assistant";
  const activeChat = isAI 
    ? { name: "Charty AI", avatar: null, type: "ai", status: "Always Online" }
    : contacts.find((c) => c.id === parseInt(id)) || contacts[0];

  // --- 1. MESSAGE ACTIONS (EDIT / DELETE / REPLY) ---
  const handleDelete = (msgId) => {
    setMessages(prev => prev.filter(m => m.id !== msgId));
  };

  const handleEditInit = (msg) => {
    setEditingMessage(msg.id);
    setReplyTo(null);
    editorRef.current.innerHTML = msg.html || msg.text;
    editorRef.current.focus();
  };

  const handleReply = (msg) => {
    setEditingMessage(null);
    setReplyTo(msg);
    editorRef.current.focus();
  };

  const handleSendMessage = () => {
    const html = editorRef.current.innerHTML;
    const text = editorRef.current.innerText;
    if (text.trim() === "") return;

    if (editingMessage) {
      setMessages(prev => prev.map(m => 
        m.id === editingMessage ? { ...m, text, html, isEdited: true } : m
      ));
      setEditingMessage(null);
    } else {
      const newMessage = {
        id: Date.now(),
        text,
        html,
        isOwn: true,
        replyRef: replyTo,
      };
      setMessages([...messages, newMessage]);
    }

    editorRef.current.innerHTML = "";
    setReplyTo(null);
    
    if (isAI) {
      setIsAiTyping(true);
      setTimeout(() => setIsAiTyping(false), 2000);
    }
  };

  // --- 2. RICH TEXT ENGINE ---
  const execCommand = (command, value = null) => {
    document.execCommand(command, false, value);
    editorRef.current.focus();
  };

  const insertEmoji = (emoji) => {
    editorRef.current.focus();
    const selection = window.getSelection();
    if (selection.rangeCount > 0) {
      const range = selection.getRangeAt(0);
      range.deleteContents();
      const node = document.createTextNode(emoji);
      range.insertNode(node);
      range.setStartAfter(node);
      range.collapse(true);
      selection.removeAllRanges();
      selection.addRange(range);
    }
    setShowEmojiPicker(false);
  };

  const insertCodeBlock = () => {
    const codeHtml = `<pre style="background: #1e1e1e; color: #9cdcfe; padding: 12px; border-radius: 8px; font-family: monospace; margin: 8px 0; border: 1px solid #333;"><code>// Code block\n</code></pre><p><br></p>`;
    execCommand('insertHTML', codeHtml);
  };

  // --- 3. UI HELPERS ---
  useEffect(() => {
    const handleClick = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) setShowMenu(false);
      if (plusMenuRef.current && !plusMenuRef.current.contains(e.target)) setShowPlusMenu(false);
      if (emojiRef.current && !emojiRef.current.contains(e.target)) setShowEmojiPicker(false);
    };
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  useEffect(() => {
    if (scrollRef.current) scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
  }, [messages, isAiTyping]);

  return (
    <div className={`flex flex-col h-full w-full relative transition-all ${isAI ? 'bg-indigo-950/10' : 'bg-gray-950'}`}>
      
      {/* HEADER (Your Original Design) */}
      <header className="h-20 flex items-center justify-between px-8 bg-gray-900/60 border-b border-gray-800/50 backdrop-blur-md z-30">
        <div className="flex items-center gap-4 cursor-pointer" onClick={() => !isAI && setIsDrawerOpen(true)}>
          <div className="relative">
            {isAI ? (
              <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center shadow-lg"><Hash className="text-white" /></div>
            ) : (
              <img src={activeChat.avatar} className="w-12 h-12 rounded-full object-cover border-2 border-indigo-500/20" alt="" />
            )}
            <span className={`absolute bottom-0 right-0 w-3 h-3 border-2 border-gray-900 rounded-full ${isAI ? 'bg-indigo-400' : 'bg-green-500'}`}></span>
          </div>
          <div>
            <h2 className="text-base font-bold text-white">{activeChat.name}</h2>
            <p className="text-[10px] text-indigo-400 font-black uppercase tracking-widest">{activeChat.status}</p>
          </div>
        </div>

        <div className="flex items-center gap-2 relative" ref={menuRef}>
          <button className="p-2.5 hover:bg-gray-800 rounded-xl text-gray-400"><Phone size={20} /></button>
          <button onClick={() => setShowMenu(!showMenu)} className={`p-2.5 rounded-xl transition-all ${showMenu ? 'bg-indigo-600 text-white' : 'text-gray-400 hover:bg-gray-800'}`}>
            <MoreVertical size={20} />
          </button>
          {showMenu && (
            <div className="absolute right-0 top-14 w-60 bg-gray-900 border border-gray-800 rounded-2xl shadow-2xl py-2 z-50 animate-in fade-in slide-in-from-top-2">
              <MenuOption icon={<User size={16}/>} label="View Profile" onClick={() => { setIsDrawerOpen(true); setShowMenu(false); }} />
              <MenuOption icon={<Search size={16}/>} label="Search Chat" />
              <div className="my-1 border-t border-gray-800/50"></div>
              <MenuOption icon={<Trash2 size={16}/>} label="Clear Conversation" danger onClick={() => setMessages([])} />
            </div>
          )}
        </div>
      </header>

      {!isAI && <ProfileDrawer isOpen={isDrawerOpen} onClose={() => setIsDrawerOpen(false)} user={activeChat} />}

      {/* CHAT AREA (With Message Mapping) */}
      <div ref={scrollRef} className="flex-1 overflow-y-auto p-8 space-y-6 custom-scrollbar">
        {messages.map((msg) => (
          <div key={msg.id} className={`flex flex-col ${msg.isOwn ? 'items-end' : 'items-start'} group`}>
            <div className="relative flex items-center gap-2 max-w-[80%]">
              
              {/* HOVER ACTIONS (Reply, Edit, Delete) */}
              <div className={`absolute top-0 ${msg.isOwn ? '-left-24' : '-right-24'} opacity-0 group-hover:opacity-100 transition-opacity flex bg-gray-900 border border-gray-800 rounded-lg shadow-xl z-10`}>
                <ActionBtn icon={<Reply size={14}/>} onClick={() => handleReply(msg)} />
                {msg.isOwn && <ActionBtn icon={<Edit3 size={14}/>} onClick={() => handleEditInit(msg)} />}
                {msg.isOwn && <ActionBtn icon={<Trash2 size={14}/>} onClick={() => handleDelete(msg.id)} danger />}
              </div>

              <div className={`p-4 rounded-2xl border ${
                msg.isOwn ? "bg-indigo-600 border-indigo-500 rounded-tr-none text-white shadow-lg" : "bg-gray-800 border-gray-700 rounded-tl-none text-gray-100"
              }`}>
                {msg.replyRef && (
                  <div className="mb-2 p-2 bg-black/20 rounded-lg border-l-2 border-indigo-300 text-[10px] opacity-70 italic truncate">
                    {msg.replyRef.text}
                  </div>
                )}
                <div dangerouslySetInnerHTML={{ __html: msg.html || msg.text }} className="text-sm" />
                {msg.isEdited && <span className="text-[8px] opacity-40 block text-right mt-1 font-black">EDITED</span>}
              </div>
            </div>
          </div>
        ))}
        {isAiTyping && <div className="text-indigo-400 text-xs animate-pulse font-bold">AI is typing...</div>}
      </div>

      {/* INPUT AREA (With Reply/Edit Bars) */}
      <div className="px-6 pb-6">
        <div className={`max-w-5xl mx-auto bg-gray-900 border rounded-2xl shadow-2xl overflow-hidden focus-within:border-indigo-500/50 transition-all ${editingMessage ? 'border-yellow-500' : 'border-gray-800'}`}>
          
          {/* ACTION PREVIEW BAR */}
          {(replyTo || editingMessage) && (
            <div className={`px-4 py-2 flex items-center justify-between border-b ${editingMessage ? 'bg-yellow-950/20 border-yellow-500/20' : 'bg-indigo-950/30 border-indigo-500/20'}`}>
                <div className={`flex items-center gap-3 border-l-2 pl-3 ${editingMessage ? 'border-yellow-500' : 'border-indigo-500'}`}>
                    <div>
                        <p className={`text-[10px] font-black uppercase tracking-widest ${editingMessage ? 'text-yellow-400' : 'text-indigo-400'}`}>{editingMessage ? "Editing" : "Replying"}</p>
                        <p className="text-xs text-gray-400 truncate max-w-md">{editingMessage ? messages.find(m => m.id === editingMessage)?.text : replyTo?.text}</p>
                    </div>
                </div>
                <button onClick={() => {setReplyTo(null); setEditingMessage(null); editorRef.current.innerHTML = "";}} className="p-1 hover:bg-gray-800 rounded-full text-gray-500"><X size={16}/></button>
            </div>
          )}

          {/* TOOLBAR */}
          <div className="flex items-center gap-1 px-3 py-2 border-b border-gray-800/40 bg-gray-950/20">
            <ToolbarButton icon={<Bold size={15} />} onClick={() => execCommand('bold')} />
            <ToolbarButton icon={<Italic size={15} />} onClick={() => execCommand('italic')} />
            <ToolbarButton icon={<Terminal size={15} />} onClick={insertCodeBlock} />
            <ToolbarButton icon={<Eraser size={15} />} onClick={() => execCommand('removeFormat')} />
          </div>

          <div className="flex items-end gap-2 p-3">
            <div className="relative" ref={plusMenuRef}>
              <button onClick={() => setShowPlusMenu(!showPlusMenu)} className="p-2.5 text-gray-500 hover:text-white transition-all"><Plus size={24} className={showPlusMenu ? 'rotate-45' : ''} /></button>
              {showPlusMenu && (
                 <div className="absolute bottom-full left-0 mb-4 w-48 bg-gray-900 border border-gray-800 rounded-2xl shadow-2xl py-2 z-50">
                    <AttachmentItem icon={<Image size={16} className="text-purple-400" />} label="Gallery" />
                    <AttachmentItem icon={<FileText size={16} className="text-blue-400" />} label="Files" />
                 </div>
              )}
            </div>

            <div className="relative" ref={emojiRef}>
              <button onClick={() => setShowEmojiPicker(!showEmojiPicker)} className="p-2.5 text-gray-500 hover:text-yellow-500 transition-colors"><Smile size={22} /></button>
              {showEmojiPicker && (
                <div className="absolute bottom-full left-0 mb-4 p-3 bg-gray-900 border border-gray-800 rounded-2xl shadow-2xl flex gap-3 z-50 animate-in fade-in">
                  {['🔥', '🚀', '💻', '✨', '✅', '😂'].map(emoji => (
                    <button key={emoji} onClick={() => insertEmoji(emoji)} className="text-xl hover:scale-125 transition-transform">{emoji}</button>
                  ))}
                </div>
              )}
            </div>

            <div
              ref={editorRef}
              contentEditable
              onKeyDown={(e) => e.key === "Enter" && !e.shiftKey && (e.preventDefault(), handleSendMessage())}
              className="flex-1 bg-transparent border-none focus:outline-none text-sm py-3 px-1 min-h-[44px] max-h-60 overflow-y-auto text-gray-200 empty:before:content-[attr(data-placeholder)] empty:before:text-gray-600 before:pointer-events-none"
              data-placeholder="Type a message..."
            />

            <button onClick={handleSendMessage} className={`p-3.5 rounded-xl shadow-lg transition-all active:scale-95 ${editingMessage ? 'bg-yellow-600 hover:bg-yellow-500' : 'bg-indigo-600 hover:bg-indigo-500'}`}>
              {editingMessage ? <Check size={18} /> : <Send size={18} />}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

// --- HELPERS (STYLING) ---
const ToolbarButton = ({ icon, onClick }) => (
  <button onClick={onClick} className="p-2 text-gray-500 hover:text-white hover:bg-gray-800 rounded-lg transition-all">{icon}</button>
);
const AttachmentItem = ({ icon, label }) => (
  <button className="w-full flex items-center px-4 py-2.5 hover:bg-gray-800 text-gray-300 text-xs font-bold transition-colors"><span className="mr-3">{icon}</span> {label}</button>
);
const MenuOption = ({ icon, label, danger, onClick }) => (
  <button onClick={onClick} className={`w-full flex items-center px-4 py-3 text-sm font-bold transition-colors group ${danger ? 'text-rose-500 hover:bg-rose-600 hover:text-white' : 'text-gray-300 hover:bg-indigo-600 hover:text-white'}`}>
    <span className="mr-3 group-hover:scale-110 transition-transform">{icon}</span> {label}
  </button>
);
const ActionBtn = ({ icon, onClick, danger }) => (
    <button onClick={onClick} className={`p-2 hover:bg-gray-800 transition-colors ${danger ? 'hover:text-rose-500' : 'hover:text-indigo-400'} text-gray-500`}>{icon}</button>
);

export default MessagePage;