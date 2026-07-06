import React, { useState } from 'react';
import { initialCases } from './data';
import { Case, ViewState } from './types';
import Dashboard from './components/Dashboard';
import CaseDetail from './components/CaseDetail';
import LiveAssistant from './components/LiveAssistant';
import { Scale, LogOut, Home, User } from 'lucide-react';

export default function App() {
  const [cases, setCases] = useState<Case[]>(initialCases);
  const [view, setView] = useState<ViewState>('dashboard');
  const [activeCase, setActiveCase] = useState<Case | null>(null);

  const handleSelectCase = (c: Case) => {
    setActiveCase(c);
    setView('case_detail');
  };

  const handleUpdateStatus = (id: string, newStatus: Case['status']) => {
    setCases(prev => prev.map(c => c.id === id ? { ...c, status: newStatus } : c));
    if (activeCase && activeCase.id === id) {
      setActiveCase(prev => prev ? { ...prev, status: newStatus } : null);
    }
  };

  return (
    <div className="h-screen bg-slate-100 flex flex-col md:flex-row text-slate-900 font-sans overflow-hidden">
      {/* Desktop Sidebar / Mobile Top Nav */}
      <aside className="w-full md:w-64 bg-slate-900 text-white flex flex-col md:fixed md:h-screen z-40 shrink-0 shadow-lg">
        <div className="p-6 flex items-center gap-2 mb-4">
          <div className="w-8 h-8 bg-blue-500 rounded-lg flex items-center justify-center font-bold text-lg">AI</div>
          <h1 className="text-lg font-bold tracking-tight hidden md:block">辅助调解平台</h1>
          <h1 className="text-lg font-bold tracking-tight md:hidden flex-1 text-center">AI辅助调解</h1>
        </div>
        
        <nav className="flex-1 px-6 space-y-1 hidden md:block">
          <div className="text-[10px] uppercase tracking-widest text-slate-500 font-bold mb-3">系统导航</div>
          <button 
            onClick={() => { setView('dashboard'); setActiveCase(null); }}
            className={`w-full flex items-center gap-3 px-3 py-2 rounded-md text-sm transition-colors ${
              view === 'dashboard' ? 'bg-blue-600 text-white font-medium' : 'text-slate-400 hover:bg-slate-800 hover:text-white'
            }`}
          >
            <Home className="w-4 h-4" /> 我的工作台
          </button>
        </nav>

        <div className="p-4 border-t border-slate-800 hidden md:block mt-auto">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-slate-700 rounded-full flex items-center justify-center text-xs font-bold text-white">李</div>
            <div className="flex-1 min-w-0">
              <p className="text-xs font-bold text-white truncate">调解员 小李</p>
              <p className="text-[10px] text-slate-500 truncate">朝阳区调解委员会</p>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 md:ml-64 relative pb-16 md:pb-0 h-full flex flex-col overflow-hidden bg-slate-100">
        {view === 'dashboard' && (
          <Dashboard cases={cases} onSelectCase={handleSelectCase} />
        )}
        
        <div className={(view === 'case_detail' || view === 'live_assistant') && activeCase ? 'block h-full overflow-hidden' : 'hidden'}>
          {activeCase && (
            <CaseDetail 
              caseData={activeCase} 
              onBack={() => { setView('dashboard'); setActiveCase(null); }}
              onUpdateStatus={handleUpdateStatus}
              onUpdateCase={(updated) => {
                 setCases(prev => prev.map(c => c.id === updated.id ? updated : c));
                 setActiveCase(updated);
              }}
              onOpenLiveAssistant={() => setView('live_assistant')}
            />
          )}
        </div>

        {view === 'live_assistant' && activeCase && (
          <LiveAssistant onClose={(hasNewSession) => {
            setView('case_detail');
            if (hasNewSession) {
               const newSession = { 
                 date: new Date().toLocaleString(), 
                 content: '本次会面完成了初步沟通，双方情绪有所缓和。女方坚持要求抚养权，男方同意在财产上让步。' 
               };
               const updated: Case = { 
                 ...activeCase, 
                 sessions: [...(activeCase.sessions || []), newSession] 
               };
               setCases(prev => prev.map(c => c.id === updated.id ? updated : c));
               setActiveCase(updated);
            }
          }} />
        )}
      </main>

      {/* Mobile Bottom Nav */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-slate-200 flex justify-around p-3 z-30 pb-safe shadow-md">
        <button 
          onClick={() => { setView('dashboard'); setActiveCase(null); }}
          className={`flex flex-col items-center gap-1 ${view === 'dashboard' ? 'text-blue-600' : 'text-slate-500'}`}
        >
          <Home className="w-5 h-5" />
          <span className="text-[10px] font-medium">工作台</span>
        </button>
        <button className="flex flex-col items-center gap-1 text-slate-500">
          <User className="w-5 h-5" />
          <span className="text-[10px] font-medium">我的</span>
        </button>
      </div>
    </div>
  );
}
