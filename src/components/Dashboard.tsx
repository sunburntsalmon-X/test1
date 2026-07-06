import React from 'react';
import { Case } from '../types';
import { Search, Filter, AlertCircle, Clock, ChevronRight } from 'lucide-react';
import { motion } from 'motion/react';

interface DashboardProps {
  cases: Case[];
  onSelectCase: (c: Case) => void;
}

export default function Dashboard({ cases, onSelectCase }: DashboardProps) {
  const getRiskColor = (level: string) => {
    switch (level) {
      case '高': return 'text-red-700 bg-red-50 border-red-200';
      case '中': return 'text-orange-700 bg-orange-50 border-orange-200';
      case '低': return 'text-emerald-700 bg-emerald-50 border-emerald-200';
      default: return 'text-slate-600 bg-slate-50 border-slate-200';
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case '登记分案': return 'bg-slate-100 text-slate-700';
      case 'AI访谈': return 'bg-blue-50 text-blue-700 border border-blue-100';
      case '调解实施': return 'bg-indigo-50 text-indigo-700 border border-indigo-100';
      case '调解终结': return 'bg-purple-50 text-purple-700 border border-purple-100';
      case '已完成': return 'bg-emerald-50 text-emerald-700 border border-emerald-100';
      default: return 'bg-slate-100 text-slate-700';
    }
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="flex flex-col h-full bg-slate-100"
    >
      <header className="h-16 bg-white border-b border-slate-200 px-6 flex items-center justify-between shrink-0">
        <div>
          <h2 className="text-lg font-semibold text-slate-900">工作台</h2>
        </div>
        <div className="flex gap-2 items-center">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input 
              type="text" 
              placeholder="搜索案号、当事人..." 
              className="pl-9 pr-4 py-1.5 border border-slate-200 rounded-md text-xs focus:outline-none focus:border-blue-500 w-full md:w-64 transition-all"
            />
          </div>
          <button className="p-1.5 border border-slate-200 rounded-md text-slate-600 hover:bg-slate-50 flex-shrink-0 transition-colors">
            <Filter className="w-4 h-4" />
          </button>
        </div>
      </header>

      <div className="p-4 md:p-6 overflow-y-auto flex-1">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {cases.map((c, i) => (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.05 }}
              key={c.id}
              onClick={() => onSelectCase(c)}
              className="bg-white border border-slate-200 rounded-lg p-4 hover:shadow-md transition-all cursor-pointer group flex flex-col h-full shadow-sm"
            >
              <div className="flex justify-between items-start mb-2">
                <span className="px-2 py-0.5 bg-blue-50 text-blue-700 text-[10px] font-bold rounded uppercase tracking-wider border border-blue-100">{c.id}</span>
                <span className={`text-[10px] px-2 py-0.5 rounded font-bold ${getStatusColor(c.status)}`}>
                  {c.status}
                </span>
              </div>
              
              <h3 className="text-sm font-bold text-slate-900 mt-2 mb-1 group-hover:text-blue-600 transition-colors line-clamp-1">{c.title}</h3>
              <p className="text-[11px] text-slate-600 mb-4">{c.parties}</p>
              
              <div className="mt-auto pt-3 border-t border-slate-100 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className={`text-[10px] px-1.5 py-0.5 rounded border flex items-center gap-1 font-bold ${getRiskColor(c.riskLevel)}`}>
                    <AlertCircle className="w-3 h-3" />
                    {c.riskLevel}风险
                  </span>
                  <span className="text-[10px] text-slate-500 flex items-center gap-1">
                    <Clock className="w-3 h-3" />
                    {c.date}
                  </span>
                </div>
                <ChevronRight className="w-3 h-3 text-slate-300 group-hover:text-blue-500 transition-colors" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.div>
  );
}
