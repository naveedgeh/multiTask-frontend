import React, { useState } from "react";
import { 
  ShieldCheck, UserPlus, Key, Settings, 
  ChevronRight, Lock, Eye, EyeOff, Check, Plus, Trash2 
} from "lucide-react";

const SuperAdminPanel = () => {
  // 1. ROLES STATE (Custom Roles defined by Super Admin)
  const [roles, setRoles] = useState([
    { id: "admin", name: "Super Admin", permissions: ["widget_builder", "ai_settings", "live_chat", "user_management"] },
    { id: "agent", name: "Support Agent", permissions: ["live_chat"] }
  ]);

  // 2. USERS STATE
  const [users, setUsers] = useState([
    { id: 1, name: "Naveed", email: "nav@admin.com", roleId: "admin" }
  ]);

  // Modals & UI States
  const [activeTab, setActiveTab] = useState("users"); // 'users' or 'roles'
  const [isUserModalOpen, setIsUserModalOpen] = useState(false);
  const [isRoleModalOpen, setIsRoleModalOpen] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  // Available Resources in System
  const allResources = [
    { id: "widget_builder", label: "Widget Customizer" },
    { id: "ai_settings", label: "AI & Prompts" },
    { id: "live_chat", label: "Live Chat Support" },
    { id: "user_management", label: "User & Role Management" },
    { id: "analytics", label: "Visitor Analytics" }
  ];

  // Temporary Form States
  const [roleForm, setRoleForm] = useState({ name: "", permissions: [] });
  const [userForm, setUserForm] = useState({ name: "", email: "", password: "", roleId: "agent" });

  // Logic: Toggle Permission for Role
  const togglePermission = (id) => {
    setRoleForm(prev => ({
      ...prev,
      permissions: prev.permissions.includes(id) 
        ? prev.permissions.filter(p => p !== id) 
        : [...prev.permissions, id]
    }));
  };

  const saveRole = () => {
    const newId = roleForm.name.toLowerCase().replace(/\s+/g, '-');
    setRoles([...roles, { ...roleForm, id: newId }]);
    setIsRoleModalOpen(false);
    setRoleForm({ name: "", permissions: [] });
  };

  const saveUser = () => {
    setUsers([...users, { ...userForm, id: Date.now() }]);
    setIsUserModalOpen(false);
    setUserForm({ name: "", email: "", password: "", roleId: "agent" });
  };

  return (
    <div className="flex h-screen bg-gray-950 text-white font-sans overflow-hidden">
      
      {/* SIDE NAVIGATION (Mini) */}
      <div className="w-64 border-r border-gray-800 bg-gray-900/50 p-6">
        <div className="flex items-center gap-2 mb-10 px-2">
            <ShieldCheck className="text-indigo-500" size={24} />
            <h2 className="font-black italic tracking-tighter uppercase">Admin Core</h2>
        </div>
        
        <nav className="space-y-2">
          <button 
            onClick={() => setActiveTab("users")}
            className={`w-full flex items-center justify-between p-3 rounded-xl text-xs font-bold transition-all ${activeTab === "users" ? "bg-indigo-600 text-white shadow-lg" : "text-gray-500 hover:bg-gray-800"}`}
          >
            <div className="flex items-center gap-3"><UserPlus size={16} /> Team Members</div>
            <ChevronRight size={14} />
          </button>
          <button 
            onClick={() => setActiveTab("roles")}
            className={`w-full flex items-center justify-between p-3 rounded-xl text-xs font-bold transition-all ${activeTab === "roles" ? "bg-indigo-600 text-white shadow-lg" : "text-gray-500 hover:bg-gray-800"}`}
          >
            <div className="flex items-center gap-3"><Lock size={16} /> Role Permissions</div>
            <ChevronRight size={14} />
          </button>
        </nav>
      </div>

      {/* MAIN CONTENT */}
      <div className="flex-1 p-10 overflow-y-auto">
        
        {/* Header */}
        <div className="flex justify-between items-center mb-8">
            <div>
                <h1 className="text-3xl font-black uppercase tracking-tighter italic">
                    {activeTab === "users" ? "Manage Team" : "Access Roles"}
                </h1>
                <p className="text-gray-500 text-xs font-medium">Control your ecosystem access levels</p>
            </div>
            <button 
                onClick={() => activeTab === "users" ? setIsUserModalOpen(true) : setIsRoleModalOpen(true)}
                className="bg-white text-black px-6 py-3 rounded-2xl font-black text-xs uppercase tracking-widest hover:scale-105 active:scale-95 transition-all"
            >
                {activeTab === "users" ? "+ Add User" : "+ Create Role"}
            </button>
        </div>

        {/* CONTENT AREA */}
        <div className="grid gap-6">
            {activeTab === "users" ? (
                // USERS LIST
                users.map(user => (
                    <div key={user.id} className="bg-gray-900 border border-gray-800 p-6 rounded-[24px] flex items-center justify-between group hover:border-indigo-500/50 transition-all">
                        <div className="flex items-center gap-4">
                            <div className="w-12 h-12 rounded-full bg-indigo-500/10 flex items-center justify-center border border-indigo-500/20">
                                <span className="font-black text-indigo-400">{user.name[0]}</span>
                            </div>
                            <div>
                                <h4 className="font-bold text-sm">{user.name}</h4>
                                <p className="text-[10px] text-gray-500">{user.email}</p>
                            </div>
                        </div>
                        <div className="flex items-center gap-10">
                            <div className="text-right">
                                <span className="text-[9px] font-black uppercase text-gray-600 block mb-1">Assigned Role</span>
                                <span className="bg-gray-800 px-3 py-1 rounded-full text-[10px] font-bold text-indigo-300 border border-gray-700 uppercase">
                                    {roles.find(r => r.id === user.roleId)?.name}
                                </span>
                            </div>
                            <button className="text-gray-700 group-hover:text-red-500 transition-colors"><Trash2 size={18} /></button>
                        </div>
                    </div>
                ))
            ) : (
                // ROLES LIST
                roles.map(role => (
                    <div key={role.id} className="bg-gray-900 border border-gray-800 p-6 rounded-[24px]">
                        <div className="flex justify-between items-center mb-4">
                            <h4 className="font-black text-sm uppercase tracking-widest text-indigo-400">{role.name}</h4>
                            <span className="text-[9px] text-gray-600 font-bold tracking-[0.2em]">{role.permissions.length} RESOURCES ACTIVE</span>
                        </div>
                        <div className="flex flex-wrap gap-2">
                            {role.permissions.map(p => (
                                <span key={p} className="bg-gray-800/50 border border-gray-700 px-3 py-1 rounded-lg text-[9px] text-gray-400">
                                    {p.replace("_", " ")}
                                </span>
                            ))}
                        </div>
                    </div>
                ))
            )}
        </div>
      </div>

      {/* MODAL: CREATE ROLE */}
      {isRoleModalOpen && (
        <div className="fixed inset-0 bg-black/90 backdrop-blur-md flex items-center justify-center z-50">
            <div className="bg-gray-900 border border-gray-800 w-[450px] p-8 rounded-[40px] shadow-2xl">
                <h3 className="text-xl font-black italic uppercase mb-6">Define New Role</h3>
                <div className="space-y-6">
                    <div>
                        <label className="text-[10px] font-bold text-gray-600 uppercase block mb-2">Role Name</label>
                        <input 
                            type="text" 
                            className="w-full bg-gray-800 border border-gray-700 p-4 rounded-2xl outline-none focus:border-indigo-500 text-sm"
                            placeholder="e.g. Content Moderator"
                            onChange={(e) => setRoleForm({...roleForm, name: e.target.value})}
                        />
                    </div>
                    <div>
                        <label className="text-[10px] font-bold text-gray-600 uppercase block mb-3">Resource Permissions</label>
                        <div className="grid gap-2">
                            {allResources.map(res => (
                                <button 
                                    key={res.id}
                                    onClick={() => togglePermission(res.id)}
                                    className={`flex items-center justify-between p-3 rounded-xl border text-[11px] font-bold transition-all ${roleForm.permissions.includes(res.id) ? "bg-indigo-600/10 border-indigo-500 text-white" : "bg-gray-800/40 border-gray-700 text-gray-500"}`}
                                >
                                    {res.label}
                                    {roleForm.permissions.includes(res.id) && <Check size={14} />}
                                </button>
                            ))}
                        </div>
                    </div>
                </div>
                <div className="flex gap-4 mt-8">
                    <button onClick={() => setIsRoleModalOpen(false)} className="flex-1 py-4 text-xs font-black uppercase text-gray-500">Cancel</button>
                    <button onClick={saveRole} className="flex-1 bg-indigo-600 py-4 rounded-2xl text-xs font-black uppercase shadow-lg shadow-indigo-600/20">Create Role</button>
                </div>
            </div>
        </div>
      )}

      {/* MODAL: ADD USER */}
      {isUserModalOpen && (
        <div className="fixed inset-0 bg-black/90 backdrop-blur-md flex items-center justify-center z-50">
            <div className="bg-gray-900 border border-gray-800 w-[450px] p-8 rounded-[40px] shadow-2xl">
                <h3 className="text-xl font-black italic uppercase mb-6">Add Team Member</h3>
                <div className="space-y-4">
                    <input type="text" placeholder="Full Name" onChange={(e) => setUserForm({...userForm, name: e.target.value})} className="w-full bg-gray-800 border border-gray-700 p-4 rounded-2xl outline-none text-sm" />
                    <input type="email" placeholder="Email Address" onChange={(e) => setUserForm({...userForm, email: e.target.value})} className="w-full bg-gray-800 border border-gray-700 p-4 rounded-2xl outline-none text-sm" />
                    <div className="relative">
                        <input 
                            type={showPassword ? "text" : "password"} 
                            placeholder="Set Password" 
                            onChange={(e) => setUserForm({...userForm, password: e.target.value})}
                            className="w-full bg-gray-800 border border-gray-700 p-4 rounded-2xl outline-none text-sm" 
                        />
                        <button onClick={() => setShowPassword(!showPassword)} className="absolute right-4 top-4 text-gray-500">
                            {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                        </button>
                    </div>
                    <div>
                        <label className="text-[10px] font-bold text-gray-600 uppercase block mb-2 px-1">Assign Access Role</label>
                        <select 
                            onChange={(e) => setUserForm({...userForm, roleId: e.target.value})}
                            className="w-full bg-gray-800 border border-gray-700 p-4 rounded-2xl outline-none text-sm appearance-none"
                        >
                            {roles.map(r => <option key={r.id} value={r.id}>{r.name}</option>)}
                        </select>
                    </div>
                </div>
                <div className="flex gap-4 mt-8">
                    <button onClick={() => setIsUserModalOpen(false)} className="flex-1 py-4 text-xs font-black uppercase text-gray-500">Cancel</button>
                    <button onClick={saveUser} className="flex-1 bg-white text-black py-4 rounded-2xl text-xs font-black uppercase">Save User</button>
                </div>
            </div>
        </div>
      )}

    </div>
  );
};

export default SuperAdminPanel;