import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Mic, Square, BrainCircuit, Scale, HeartHandshake, X } from 'lucide-react';

interface LiveAssistantProps {
  onClose: (hasNewSession?: boolean) => void;
}

interface TranscriptItem {
  speaker: string;
  text: string;
  type: 'mediator' | 'partyA' | 'partyB';
}

const mockTranscriptSequence = [
  { speaker: '女方(李某)', text: '我不同意！他既然做出那种事，凭什么还要分走一半的钱？孩子必须归我，钱也得归我！', type: 'partyA' as const },
  { speaker: '男方(张某)', text: '你别血口喷人！我说了那只是普通应酬。房子首付是我爸妈出的，凭什么全给你？', type: 'partyB' as const },
];

export default function LiveAssistant({ onClose }: LiveAssistantProps) {
  const [isRecording, setIsRecording] = useState(true);
  const [transcripts, setTranscripts] = useState<TranscriptItem[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    if (!isRecording) return;

    if (currentIndex < mockTranscriptSequence.length) {
      const timer = setTimeout(() => {
        setTranscripts(prev => [...prev, mockTranscriptSequence[currentIndex]]);
        setCurrentIndex(prev => prev + 1);
      }, 3000); // add a new message every 3 seconds for demo
      return () => clearTimeout(timer);
    }
  }, [currentIndex, isRecording]);

  return (
    <motion.div 
      initial={{ opacity: 0, y: '100%' }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: '100%' }}
      className="fixed inset-0 z-50 bg-slate-100 flex flex-col md:flex-row font-sans text-slate-900 overflow-hidden"
    >
      {/* Header for mobile (close button) */}
      <div className="absolute top-4 right-4 z-50 md:hidden">
        <button 
          onClick={() => onClose(false)}
          className="w-8 h-8 bg-white border border-slate-200 rounded-md flex items-center justify-center shadow-sm text-slate-500 hover:text-slate-900"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      {/* Main Transcript Area */}
      <div className="flex-1 flex flex-col h-full bg-slate-50 relative">
        <header className="h-16 px-6 border-b border-slate-200 flex items-center justify-between bg-white shrink-0 shadow-sm z-10">
          <div className="flex items-center gap-3">
            <div className={`w-2 h-2 rounded-full ${isRecording ? 'bg-red-500 animate-pulse' : 'bg-slate-300'}`} />
            <h2 className="font-semibold text-sm">实时调解笔录</h2>
            <span className="text-[11px] text-slate-500 font-mono bg-slate-100 px-2 py-0.5 rounded">00:14:23</span>
          </div>
          <button 
            onClick={() => onClose(true)}
            className="hidden md:flex items-center gap-1 text-[11px] font-bold text-slate-500 hover:text-slate-900 uppercase tracking-wider bg-slate-100 px-2 py-1 rounded border border-slate-200 transition-colors"
          >
            <X className="w-3 h-3" /> 结束会面
          </button>
        </header>

        <div className="flex-1 overflow-y-auto p-4 md:p-6 space-y-4 pb-24">
          {transcripts.map((t, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className={`flex flex-col ${t.type === 'mediator' ? 'items-center' : t.type === 'partyA' ? 'items-start' : 'items-end'}`}
            >
              <span className="text-[10px] font-bold text-slate-400 mb-1">{t.speaker}</span>
              <div className={`px-3 py-2 rounded-lg max-w-[85%] md:max-w-[70%] text-xs leading-relaxed shadow-sm ${
                t.type === 'partyA' ? 'bg-white text-slate-800 rounded-tl-sm border border-slate-200' :
                t.type === 'partyB' ? 'bg-blue-50 text-blue-900 rounded-tr-sm border border-blue-100' :
                'bg-slate-200 text-slate-800 rounded-md border border-slate-300'
              }`}>
                {t.text}
              </div>
            </motion.div>
          ))}
          {isRecording && currentIndex < mockTranscriptSequence.length && (
            <div className="flex items-center gap-1.5 text-slate-400 p-2">
              <span className="w-1.5 h-1.5 bg-slate-300 rounded-full animate-bounce"></span>
              <span className="w-1.5 h-1.5 bg-slate-300 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></span>
              <span className="w-1.5 h-1.5 bg-slate-300 rounded-full animate-bounce" style={{ animationDelay: '0.4s' }}></span>
            </div>
          )}
        </div>

        {/* Recording Controls */}
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex justify-center z-20">
          <button 
            onClick={() => setIsRecording(!isRecording)}
            className={`flex items-center gap-2 px-6 py-2.5 rounded-full shadow-md text-white text-xs font-bold transition-transform hover:scale-105 active:scale-95 border ${
              isRecording ? 'bg-red-500 border-red-600' : 'bg-slate-800 border-slate-900'
            }`}
          >
            {isRecording ? (
              <><Square className="w-4 h-4 fill-current" /> 暂停记录</>
            ) : (
              <><Mic className="w-4 h-4" /> 恢复记录</>
            )}
          </button>
        </div>
      </div>

      {/* AI Assistant Sidebar */}
      <div className="w-full md:w-80 bg-white border-t md:border-t-0 md:border-l border-slate-200 h-[40vh] md:h-full flex flex-col shrink-0 shadow-sm z-20">
        <header className="h-16 px-4 border-b border-slate-200 flex items-center gap-2 bg-slate-50 shrink-0">
          <BrainCircuit className="w-4 h-4 text-blue-600" />
          <h2 className="font-semibold text-sm text-slate-800">AI 助理实时提示</h2>
        </header>

        <div className="p-4 space-y-3 overflow-y-auto flex-1">
          <AnimatePresence>
            {currentIndex >= 1 && (
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                className="bg-white border border-slate-200 rounded-lg p-3 shadow-sm"
              >
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-[10px] font-bold bg-indigo-100 text-indigo-700 px-1.5 py-0.5 rounded">话术建议</span>
                </div>
                <p className="text-[11px] text-slate-600 leading-relaxed">
                  <span className="font-bold text-slate-800">检测到女方情绪激动：</span><br/>
                  “李女士，我非常理解您现在觉得不公平、受委屈的心情，带孩子确实付出了很多心血。咱们先冷静下来，把关注点放在怎么做才对孩子的未来最好，好吗？”
                </p>
              </motion.div>
            )}

            {currentIndex >= 2 && (
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                className="bg-white border border-slate-200 rounded-lg p-3 shadow-sm mt-3"
              >
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-[10px] font-bold bg-teal-100 text-teal-700 px-1.5 py-0.5 rounded">法律提示</span>
                </div>
                <p className="text-[11px] text-slate-600 leading-relaxed">
                  <span className="font-bold text-slate-800">男方提到首付由父母出资：</span><br/>
                  根据《民法典》及司法解释，婚后父母为双方购房出资，无明确约定的，通常视为对夫妻双方的赠与。建议引导双方提供出资证明及相关协议。
                </p>
              </motion.div>
            )}
          </AnimatePresence>
          
          {currentIndex === 0 && (
             <div className="h-full flex flex-col items-center justify-center text-slate-400 py-12">
               <BrainCircuit className="w-6 h-6 mb-2 opacity-50" />
               <p className="text-[11px] text-center px-4">监听中... 助理将根据对话实时提供建议</p>
             </div>
          )}
        </div>
      </div>
    </motion.div>
  );
}
