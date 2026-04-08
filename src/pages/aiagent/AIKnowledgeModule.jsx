import React from "react";
import { FileText, UploadCloud, Globe, CheckCircle, Trash2 } from "lucide-react";

const AIKnowledgeModule = () => {
  return (
    <div className="flex-1 bg-black p-10 min-h-screen overflow-y-auto custom-scrollbar">
      <div className="mb-12">
        <h1 className="text-4xl font-black italic uppercase text-white">Brain <span className="text-blue-500">Data</span></h1>
        <p className="text-gray-600 text-[10px] font-black uppercase tracking-widest mt-2">Feed your AI with proprietary documentation</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
        <div className="space-y-8">
          <div className="bg-gray-900/40 border-2 border-dashed border-gray-800 p-12 rounded-[40px] flex flex-col items-center group hover:border-blue-500/50 cursor-pointer">
            <UploadCloud size={40} className="text-blue-500 mb-4" />
            <h3 className="text-sm font-black text-white uppercase">Upload Documents</h3>
          </div>
          <div className="bg-gray-900/40 border border-gray-800 p-8 rounded-[40px]">
            <h3 className="text-xs font-black uppercase text-gray-400 mb-6 flex items-center gap-2"><Globe size={14}/> Sync URL</h3>
            <div className="flex gap-3">
              <input type="text" placeholder="https://docs.company.com" className="flex-1 bg-black border border-gray-800 p-4 rounded-xl text-xs text-white outline-none focus:border-blue-500" />
              <button className="bg-blue-600 px-6 rounded-xl text-[10px] font-black uppercase text-white">Fetch</button>
            </div>
          </div>
        </div>

        <div className="bg-gray-900/40 border border-gray-800 p-8 rounded-[40px]">
          <h3 className="text-xs font-black uppercase text-gray-400 mb-8 flex items-center gap-2"><CheckCircle size={14} className="text-green-500"/> Trained Resources</h3>
          <div className="space-y-4">
             <div className="flex items-center justify-between p-5 bg-black border border-gray-800 rounded-3xl">
                <div className="flex items-center gap-4">
                  <FileText className="text-blue-500" />
                  <div><p className="text-xs font-black text-white">Policy_2026.pdf</p><p className="text-[9px] text-gray-600 uppercase">Synced</p></div>
                </div>
                <Trash2 size={16} className="text-gray-700 hover:text-red-500 cursor-pointer" />
             </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AIKnowledgeModule;