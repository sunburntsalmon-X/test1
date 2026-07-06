import React, { useState } from 'react';
import { Case } from '../types';
import { ArrowLeft, Sparkles, BrainCircuit, Scale, FileText, CheckCircle2, Bot, Play, Mic, FileDown, AlertCircle, Clock, ChevronRight } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface CaseDetailProps {
  caseData: Case;
  onBack: () => void;
  onUpdateStatus: (id: string, newStatus: Case['status']) => void;
  onUpdateCase: (updatedCase: Case) => void;
  onOpenLiveAssistant: () => void;
}

export default function CaseDetail({ caseData, onBack, onUpdateStatus, onUpdateCase, onOpenLiveAssistant }: CaseDetailProps) {
  const [activeTab, setActiveTab] = useState<Case['status']>(caseData.status === '已完成' ? '调解终结' : caseData.status);

  const tabs = ['登记分案', 'AI访谈', '调解实施', '调解终结'];
  const tabIndex = tabs.indexOf(activeTab);

  const handleStartAIInterview = () => {
    onUpdateStatus(caseData.id, 'AI访谈');
    onUpdateCase({ ...caseData, status: 'AI访谈', interviewStep: 'outline' });
    setActiveTab('AI访谈');
  };

  const handleConfirmOutline = () => {
    onUpdateCase({ ...caseData, interviewStep: 'simulating' });
    setTimeout(() => {
      onUpdateCase({ ...caseData, interviewStep: 'completed' });
    }, 4000);
  };

  const handleStartMediation = () => {
    onUpdateStatus(caseData.id, '调解实施');
    setActiveTab('调解实施');
  };

  const handleFinishMediation = () => {
    onUpdateStatus(caseData.id, '调解终结');
    setActiveTab('调解终结');
  };

  const handleCloseCase = () => {
    onUpdateStatus(caseData.id, '已完成');
    onBack();
  };

  return (
    <motion.div 
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      className="h-full bg-slate-100 flex flex-col overflow-hidden"
    >
      {/* Header */}
      <header className="h-auto md:h-16 bg-white border-b border-slate-200 px-4 md:px-6 flex flex-col md:flex-row md:items-center justify-between shrink-0 py-3 md:py-0 gap-3">
        <div className="flex items-center gap-3">
          <button 
            onClick={onBack}
            className="flex items-center text-slate-500 hover:text-slate-900 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>
          <div className="h-4 w-px bg-slate-200 hidden md:block"></div>
          <span className="px-2 py-1 bg-blue-50 text-blue-700 text-[10px] font-bold rounded uppercase tracking-wider border border-blue-100 hidden md:inline-block">
            {caseData.id}
          </span>
          <h2 className="text-sm md:text-lg font-semibold text-slate-900 line-clamp-1">{caseData.type}：{caseData.title}</h2>
        </div>
        <div className="flex items-center gap-3">
          <span className={`flex items-center gap-1 text-[10px] font-bold px-2 py-1 rounded border ${
            caseData.riskLevel === '高' ? 'bg-red-50 text-red-700 border-red-200' : 
            caseData.riskLevel === '中' ? 'bg-orange-50 text-orange-700 border-orange-200' : 
            'bg-emerald-50 text-emerald-700 border-emerald-200'
          }`}>
            <AlertCircle className="w-3 h-3" />
            {caseData.riskLevel}风险
          </span>
          {activeTab === '登记分案' && (
            <button 
              onClick={handleStartAIInterview}
              className="px-3 py-1.5 bg-blue-600 text-white text-xs font-medium rounded-md shadow-sm hover:bg-blue-700"
            >
              发起AI访谈
            </button>
          )}
        </div>
      </header>

      {/* Process Tabs */}
      <div className="border-b border-slate-200 px-4 md:px-6 flex overflow-x-auto bg-white z-10 shrink-0">
        {tabs.map((tab, idx) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab as Case['status'])}
            className={`whitespace-nowrap py-3 px-4 text-xs font-bold uppercase tracking-wider border-b-2 transition-colors relative flex-1 text-center ${
              activeTab === tab 
                ? 'border-blue-600 text-blue-700' 
                : idx < tabIndex 
                  ? 'border-transparent text-slate-500 hover:text-slate-900' 
                  : 'border-transparent text-slate-300 cursor-not-allowed'
            }`}
            disabled={idx > tabs.indexOf(caseData.status === '已完成' ? '调解终结' : caseData.status)}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Content Area */}
      <div className="flex-1 p-4 bg-slate-100 overflow-y-auto">
        <AnimatePresence mode="wait">
          
          {/* Tab 1: Preparation */}
          {activeTab === '登记分案' && (
            <motion.div
              key="tab1"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="grid grid-cols-1 md:grid-cols-12 gap-4"
            >
              <div className="md:col-span-8 flex flex-col gap-4">
                <div className="bg-white rounded-lg border border-slate-200 p-4 shadow-sm">
                  <h3 className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-3 flex items-center gap-2">
                    <span className="w-1 h-3 bg-blue-600 rounded-full"></span> 案件摘要
                  </h3>
                  <div className="text-sm leading-relaxed text-slate-700">
                    <p>{caseData.summary}</p>
                  </div>
                </div>

                <div className="bg-white rounded-lg border border-slate-200 p-4 shadow-sm">
                  <h3 className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-3 flex items-center gap-2">
                    <span className="w-1 h-3 bg-orange-500 rounded-full"></span> 风险识别与预警
                  </h3>
                  <div className="space-y-3">
                    <div className="p-3 bg-red-50 rounded-md border-l-4 border-red-500">
                      <div className="text-xs font-bold text-red-800">高风险预警</div>
                      <div className="text-[11px] text-red-700 mt-1">双方情绪激动，存在发生过激行为可能；抚养权争夺激烈，需防范藏匿儿童风险。</div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="md:col-span-4 flex flex-col gap-4">
                <div className="bg-white rounded-lg border border-slate-200 p-4 shadow-sm flex-1">
                  <h3 className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-3 flex items-center gap-2">
                     <span className="w-1 h-3 bg-indigo-500 rounded-full"></span> 推荐法条
                  </h3>
                  <div className="space-y-2">
                    {caseData.legalBasis?.map((basis, idx) => (
                      <div key={idx} className="p-2 bg-slate-50 rounded border border-slate-200 text-[11px] text-slate-700">
                        {basis}
                      </div>
                    ))}
                  </div>
                </div>

                <div className="bg-white rounded-lg border border-slate-200 p-4 shadow-sm flex-1 overflow-hidden flex flex-col">
                  <h3 className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-3 flex items-center gap-2">
                     <span className="w-1 h-3 bg-purple-500 rounded-full"></span> 类案判例参考
                  </h3>
                  <div className="flex-1 overflow-y-auto space-y-3">
                    <div className="p-2 bg-slate-50 rounded border border-slate-200">
                      <div className="text-[10px] font-bold text-blue-700 mb-1">(2025) 京01民终114号</div>
                      <div className="text-[11px] text-slate-600 leading-snug">男方婚外情导致离婚，法院裁定房产4:6分割，子女归女方抚养。</div>
                    </div>
                    <div className="p-2 bg-slate-50 rounded border border-slate-200">
                      <div className="text-[10px] font-bold text-blue-700 mb-1">(2024) 沪02民初882号</div>
                      <div className="text-[11px] text-slate-600 leading-snug">双方均争夺两子抚养权，判决由生活习惯与学校距离更近的一方主养。</div>
                    </div>
                    <div className="p-2 bg-slate-50 rounded border border-slate-200 opacity-60">
                      <div className="text-[10px] font-bold text-blue-700 mb-1">(2024) 粤03民终55号</div>
                      <div className="text-[11px] text-slate-600 leading-snug">调解达成：男方支付一次性经济补偿金40万，获得房屋全额所有权。</div>
                    </div>
                  </div>
                </div>

                <div className="bg-white rounded-lg border border-slate-200 p-4 shadow-sm">
                  <h3 className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-3 flex items-center gap-2">
                     <span className="w-1 h-3 bg-emerald-500 rounded-full"></span> 生成文书
                  </h3>
                  <div className="flex flex-col gap-2">
                    <button className="text-xs bg-slate-50 border border-slate-200 px-3 py-2 rounded text-left hover:bg-slate-100 flex items-center justify-between transition-colors">
                      人民调解申请书.pdf <FileDown className="w-3 h-3 text-slate-400"/>
                    </button>
                    <button className="text-xs bg-slate-50 border border-slate-200 px-3 py-2 rounded text-left hover:bg-slate-100 flex items-center justify-between transition-colors">
                      受理通知书.pdf <FileDown className="w-3 h-3 text-slate-400"/>
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          )}

           {/* Tab 2: AI Interview */}
          {activeTab === 'AI访谈' && (
            <motion.div
              key="tab2"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="space-y-4 max-w-2xl mx-auto mt-4"
            >
               <div className="bg-white border border-slate-200 rounded-lg p-6 text-center shadow-sm">
                  {(!caseData.interviewStep || caseData.interviewStep === 'outline') ? (
                    <div className="text-left space-y-4">
                      <h3 className="text-sm font-bold text-slate-900 mb-4 flex items-center gap-2">
                        <Bot className="w-5 h-5 text-blue-600" /> AI 结构化访谈提纲
                      </h3>
                      <p className="text-xs text-slate-500 mb-4">请确认系统为您生成的初始访谈提纲，确认后 AI 数字人将基于此提纲与当事人进行初步沟通。</p>
                      <ul className="text-xs space-y-3 bg-slate-50 p-4 rounded-md border border-slate-200">
                        <li className="flex items-start gap-2 text-slate-700">
                          <input type="checkbox" defaultChecked className="mt-0.5 rounded text-blue-600 focus:ring-blue-500" />
                          确认双方分居具体起始时间与事实
                        </li>
                        <li className="flex items-start gap-2 text-slate-700">
                          <input type="checkbox" defaultChecked className="mt-0.5 rounded text-blue-600 focus:ring-blue-500" />
                          摸排子女目前实际生活状态与照顾人
                        </li>
                        <li className="flex items-start gap-2 text-slate-700">
                          <input type="checkbox" defaultChecked className="mt-0.5 rounded text-blue-600 focus:ring-blue-500" />
                          核实房产首付款来源及后续房贷偿还情况
                        </li>
                        <li className="flex items-start gap-2 text-slate-700">
                          <input type="checkbox" defaultChecked className="mt-0.5 rounded text-blue-600 focus:ring-blue-500" />
                          探测双方对“共同抚养”方案的接受度
                        </li>
                      </ul>
                      <div className="flex justify-end mt-6 pt-4 border-t border-slate-100">
                        <button 
                          onClick={handleConfirmOutline}
                          className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md text-sm font-medium shadow-sm transition-colors"
                        >
                          确认提纲并开启 AI 访谈
                        </button>
                      </div>
                    </div>
                  ) : caseData.interviewStep === 'simulating' ? (
                    <div className="py-8 space-y-4">
                      <div className="w-12 h-12 bg-blue-50 rounded-full flex items-center justify-center mx-auto mb-4 border border-blue-100 relative">
                        <Bot className="w-6 h-6 text-blue-600 z-10 relative" />
                        <motion.div 
                          animate={{ scale: [1, 1.5, 1], opacity: [0.5, 0, 0.5] }} 
                          transition={{ repeat: Infinity, duration: 2 }}
                          className="absolute inset-0 bg-blue-200 rounded-full"
                        />
                      </div>
                      <h3 className="text-sm font-bold text-slate-900">AI 调解数字人正在与当事人沟通...</h3>
                      <p className="text-[11px] text-slate-500 max-w-md mx-auto">
                        系统正基于结构化提纲收集核心诉求，进行初步的法律知识解答及情绪疏导。引导双方从“对抗”转向“对话”。
                      </p>
                      <div className="w-full max-w-sm mx-auto bg-slate-100 h-1.5 rounded-full overflow-hidden mt-6">
                        <motion.div 
                          initial={{ width: 0 }} 
                          animate={{ width: '100%' }} 
                          transition={{ duration: 4, ease: "linear" }}
                          className="h-full bg-blue-600 rounded-full"
                        />
                      </div>
                    </div>
                  ) : (
                    <div className="py-6 space-y-4">
                      <div className="w-12 h-12 bg-emerald-50 rounded-full flex items-center justify-center mx-auto mb-4 border border-emerald-100">
                        <CheckCircle2 className="w-6 h-6 text-emerald-600" />
                      </div>
                      <h3 className="text-sm font-bold text-slate-900">AI 访谈收集已完成</h3>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-left mt-6">
                         <div className="bg-slate-50 p-3 rounded-md border border-slate-200">
                           <h4 className="text-[10px] uppercase tracking-wider font-bold text-slate-500 mb-2">情绪平复度评估</h4>
                           <div className="flex items-center justify-between mb-1 text-[11px]">
                             <span className="text-slate-700">男方 (张某)</span>
                             <span className="text-amber-600 font-bold bg-amber-50 px-1.5 py-0.5 rounded border border-amber-100">中等激动</span>
                           </div>
                           <div className="flex items-center justify-between text-[11px]">
                             <span className="text-slate-700">女方 (李某)</span>
                             <span className="text-emerald-600 font-bold bg-emerald-50 px-1.5 py-0.5 rounded border border-emerald-100">趋于理性</span>
                           </div>
                         </div>
                         <div className="bg-slate-50 p-3 rounded-md border border-slate-200">
                           <h4 className="text-[10px] uppercase tracking-wider font-bold text-slate-500 mb-2">调解意愿评估</h4>
                           <p className="text-[11px] text-slate-600 leading-relaxed">双方均表达了希望尽快解决纠纷的意愿，未发现严重家暴等脱离调解服务范畴的事项，具备正式调解基础。</p>
                         </div>
                      </div>
                    </div>
                  )}
               </div>
               
               {caseData.interviewStep === 'completed' && (
                 <div className="flex justify-end pt-2">
                   <button 
                     onClick={handleStartMediation}
                     className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md text-sm font-medium flex items-center gap-2 shadow-sm transition-colors w-full md:w-auto justify-center"
                   >
                     确认微调结果，正式介入调解 <ChevronRight className="w-4 h-4" />
                   </button>
                 </div>
               )}
            </motion.div>
          )}

          {/* Tab 3: Implementation */}
          {activeTab === '调解实施' && (
            <motion.div
              key="tab3"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="grid grid-cols-1 md:grid-cols-12 gap-4 h-full"
            >
              {/* Left Column (8): Facts, Legal, Records */}
              <div className="md:col-span-8 flex flex-col gap-4 overflow-y-auto pr-2 pb-4">
                <div className="bg-white rounded-lg border border-slate-200 p-4 shadow-sm">
                  <h3 className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-3 flex items-center gap-2">
                    <span className="w-1 h-3 bg-blue-600 rounded-full"></span> 纠纷事实与争议焦点
                  </h3>
                  <div className="space-y-2 text-sm text-slate-700">
                    {caseData.facts?.map((fact, i) => (
                      <p key={i} className="flex gap-2 leading-relaxed">
                        <span className="text-blue-500 font-bold">•</span>
                        {fact}
                      </p>
                    ))}
                  </div>
                </div>

                <div className="bg-white rounded-lg border border-slate-200 p-4 shadow-sm">
                  <h3 className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-3 flex items-center gap-2">
                    <span className="w-1 h-3 bg-emerald-500 rounded-full"></span> 法律依据
                  </h3>
                  <div className="space-y-2">
                    {caseData.legalBasis?.map((basis, idx) => (
                      <div key={idx} className="p-3 bg-slate-50 rounded border border-slate-200 text-xs text-slate-700 leading-relaxed shadow-sm">
                        {basis}
                      </div>
                    ))}
                  </div>
                </div>

                <div className="bg-white rounded-lg border border-slate-200 p-4 shadow-sm flex-1 flex flex-col min-h-[250px]">
                  <h3 className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-3 flex items-center gap-2">
                    <span className="w-1 h-3 bg-indigo-500 rounded-full"></span> 调解记录
                  </h3>
                  <div className="flex-1 overflow-y-auto space-y-3">
                    {caseData.sessions && caseData.sessions.length > 0 ? (
                      caseData.sessions.map((session, i) => (
                        <div key={i} className="p-3 bg-slate-50 rounded border border-slate-200 shadow-sm">
                           <div className="text-[10px] text-slate-500 mb-1 flex items-center gap-1 font-mono">
                             <Clock className="w-3 h-3" /> {session.date}
                           </div>
                           <div className="text-xs text-slate-700 leading-relaxed">
                             {session.content}
                           </div>
                        </div>
                      ))
                    ) : (
                      <div className="h-full flex flex-col items-center justify-center text-slate-400 py-8">
                        <FileText className="w-6 h-6 mb-2 opacity-30" />
                        <p className="text-xs">暂无调解记录，点击右侧开启实时助手进行记录</p>
                      </div>
                    )}
                  </div>
                </div>
              </div>

              {/* Right Column (4): Strategy and Controls */}
              <div className="md:col-span-4 flex flex-col gap-4 overflow-hidden pb-4">
                <div className="bg-white rounded-lg border border-slate-200 p-4 shadow-sm h-full flex flex-col">
                   <div className="flex justify-between items-center mb-4">
                     <h3 className="text-xs font-bold text-slate-500 uppercase tracking-wider flex items-center gap-2">
                       <span className="w-1 h-3 bg-orange-500 rounded-full"></span> 调解方法与策略建议
                     </h3>
                     <button className="text-[10px] px-2 py-1 bg-slate-50 border border-slate-200 rounded text-slate-600 hover:bg-slate-100">刷新</button>
                   </div>
                   
                   <div className="flex-1 space-y-5 overflow-y-auto pr-2">
                      <section>
                        <div className="flex items-center gap-2 mb-2">
                          <span className="text-[10px] font-bold bg-indigo-100 text-indigo-700 px-1.5 py-0.5 rounded">策略一</span>
                          <h4 className="text-sm font-bold text-slate-800">心理疏导：共情切入</h4>
                        </div>
                        <p className="text-xs text-slate-600 leading-relaxed pl-4 border-l-2 border-indigo-200 italic">
                          从孩子成长需要完整关爱的角度切入，降低双方对立情绪。
                        </p>
                      </section>

                      <section>
                        <div className="flex items-center gap-2 mb-2">
                          <span className="text-[10px] font-bold bg-teal-100 text-teal-700 px-1.5 py-0.5 rounded">策略二</span>
                          <h4 className="text-sm font-bold text-slate-800">背靠背调解</h4>
                        </div>
                        <p className="text-xs text-slate-600 leading-relaxed pl-4 border-l-2 border-teal-200">
                          建议先分别进行单独会面。女方重点疏导被背叛的愤怒情绪，男方重点说明过错方在财产分割中的法律劣势。
                        </p>
                      </section>

                      <section className="mt-6 p-4 bg-slate-50 border border-dashed border-slate-300 rounded-lg">
                        <h4 className="text-xs font-bold mb-3 text-slate-700 flex items-center gap-2">
                          <Sparkles className="w-3 h-3 text-blue-500" />
                          焦点突破建议
                        </h4>
                        <div className="p-2 bg-white text-[11px] rounded border border-slate-200 text-slate-700 shadow-sm">
                          在确认财产清单无误后，优先解决抚养权争议，财产问题可引入第三方评估。
                        </div>
                      </section>
                   </div>

                   <div className="pt-4 border-t border-slate-100 mt-4 space-y-3">
                     <div className="bg-slate-900 rounded-lg p-4 text-white text-center shadow-sm relative overflow-hidden border border-slate-800">
                       <div className="absolute inset-0 bg-gradient-to-b from-blue-900/40 to-transparent pointer-events-none" />
                       <Mic className="w-6 h-6 text-blue-400 mx-auto mb-2 relative z-10" />
                       <h3 className="font-bold text-xs mb-1 relative z-10">会面记录助手</h3>
                       <p className="text-slate-400 text-[10px] mb-3 relative z-10">AI 将自动记录并提示话术与法条。</p>
                       
                       <button 
                         onClick={onOpenLiveAssistant}
                         className="w-full bg-blue-600 hover:bg-blue-500 text-white py-1.5 text-xs rounded-md font-medium flex items-center justify-center gap-2 transition-colors relative z-10 shadow-sm"
                       >
                         <Play className="w-3 h-3 fill-current" /> 开启实时助手
                       </button>
                     </div>
                     <button 
                       onClick={handleFinishMediation}
                       className="w-full bg-emerald-600 hover:bg-emerald-700 text-white py-2.5 text-sm rounded-md font-bold transition-colors shadow-sm mt-2"
                     >
                       进入调解总结
                     </button>
                   </div>
                </div>
              </div>
            </motion.div>
          )}

          {/* Tab 4: Conclusion */}
          {activeTab === '调解终结' && (
            <motion.div
              key="tab4"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="space-y-4 max-w-2xl mx-auto mt-4"
            >
               <div className="bg-white border border-slate-200 rounded-lg p-6 text-center shadow-sm">
                  <div className="w-12 h-12 bg-green-50 rounded-full flex items-center justify-center mx-auto mb-4 border border-green-100">
                    <CheckCircle2 className="w-6 h-6 text-green-600" />
                  </div>
                  <h3 className="text-lg font-bold text-slate-900 mb-2">调解成功归档</h3>
                  <p className="text-[11px] text-slate-500 mb-6">系统已自动归档案件信息，并生成相关法律文书。</p>
                  
                  <div className="flex flex-col sm:flex-row gap-3 justify-center">
                    <button className="flex items-center justify-center gap-2 px-4 py-2 border border-slate-200 text-slate-700 text-sm rounded-md hover:bg-slate-50 font-medium transition-colors">
                      <FileText className="w-4 h-4" /> 预览调解协议书
                    </button>
                    <button className="flex items-center justify-center gap-2 px-4 py-2 bg-blue-600 text-white text-sm rounded-md hover:bg-blue-700 font-medium transition-colors shadow-sm">
                      <FileDown className="w-4 h-4" /> 打包下载卷宗
                    </button>
                  </div>
               </div>

               <div className="bg-amber-50 border border-amber-200 rounded-lg p-4 flex items-start gap-3 shadow-sm">
                 <Clock className="w-4 h-4 text-amber-600 flex-shrink-0 mt-0.5" />
                 <div>
                   <h4 className="font-bold text-amber-900 text-xs">回访提醒已设置</h4>
                   <p className="text-amber-700 text-[11px] mt-1">平台将在 30 天后（2026年8月2日）提醒您对本案进行跟踪回访，确认协议履行情况。</p>
                 </div>
               </div>

               {caseData.status !== '已完成' && (
                <div className="flex justify-center pt-4">
                  <button 
                    onClick={handleCloseCase}
                    className="text-xs text-slate-500 hover:text-slate-900 font-medium underline underline-offset-4"
                  >
                    处理完毕，返回工作台
                  </button>
                </div>
               )}
            </motion.div>
          )}

        </AnimatePresence>
      </div>
    </motion.div>
  );
}
