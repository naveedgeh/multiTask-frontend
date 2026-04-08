import React, { useState } from "react";

const CreateGroupModal = ({ isOpen, onClose, contacts }) => {
  const [groupName, setGroupName] = useState("");
  const [selectedMembers, setSelectedMembers] = useState([]);

  if (!isOpen) return null;

  const toggleMember = (id) => {
    setSelectedMembers(prev => 
      prev.includes(id) ? prev.filter(m => m !== id) : [...prev, id]
    );
  };

  const handleCreate = () => {
    const newGroup = {
      name: groupName,
      members: selectedMembers,
      avatar: `https://ui-avatars.com/api/?name=${groupName}&background=4f46e5&color=fff`
    };
    console.log("Creating Group:", newGroup);
    // Logic to save group to your state/DB goes here
    onClose();
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-gray-900 border border-gray-800 w-full max-w-md rounded-[2.5rem] shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
        
        {/* Header */}
        <div className="p-6 border-b border-gray-800 flex justify-between items-center bg-gray-900/50">
          <h3 className="text-xl font-black text-white italic tracking-tight">New Channel</h3>
          <button onClick={onClose} className="text-gray-500 hover:text-white text-2xl">&times;</button>
        </div>

        <div className="p-6 space-y-6 overflow-y-auto custom-scrollbar">
          {/* Group Identity */}
          <div className="flex flex-col items-center gap-4">
             <div className="w-20 h-20 bg-gray-800 rounded-3xl border-2 border-dashed border-gray-700 flex items-center justify-center text-gray-500 cursor-pointer hover:border-indigo-500 transition-all">
                <span className="text-xs font-bold">Add Photo</span>
             </div>
             <input 
                type="text" 
                placeholder="Group Name" 
                className="w-full bg-gray-950 border border-gray-800 rounded-2xl py-3 px-4 text-white focus:ring-2 ring-indigo-500 transition-all outline-none"
                value={groupName}
                onChange={(e) => setGroupName(e.target.value)}
             />
          </div>

          {/* Member Selection */}
          <div>
            <p className="text-[10px] font-black text-gray-500 uppercase tracking-widest mb-4">Select Members</p>
            <div className="space-y-2">
              {contacts.filter(c => c.type === "user").map(contact => (
                <div 
                  key={contact.id} 
                  onClick={() => toggleMember(contact.id)}
                  className={`flex items-center justify-between p-3 rounded-2xl border cursor-pointer transition-all ${
                    selectedMembers.includes(contact.id) 
                    ? "bg-indigo-600/10 border-indigo-500/50" 
                    : "bg-gray-950 border-transparent hover:bg-gray-800"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <img src={contact.avatar} className="w-8 h-8 rounded-full" alt="" />
                    <span className="text-sm font-bold text-gray-200">{contact.name}</span>
                  </div>
                  <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                    selectedMembers.includes(contact.id) ? "bg-indigo-500 border-indigo-500" : "border-gray-700"
                  }`}>
                    {selectedMembers.includes(contact.id) && <span className="text-white text-[10px]">✓</span>}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="p-6 bg-gray-950 border-t border-gray-800">
          <button 
            disabled={!groupName || selectedMembers.length === 0}
            onClick={handleCreate}
            className="w-full py-4 bg-indigo-600 hover:bg-indigo-500 disabled:opacity-30 disabled:hover:bg-indigo-600 text-white font-black rounded-2xl shadow-xl shadow-indigo-600/20 transition-all uppercase tracking-widest text-xs"
          >
            Create Group
          </button>
        </div>
      </div>
    </div>
  );
};

export default CreateGroupModal;