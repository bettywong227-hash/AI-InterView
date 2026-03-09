import React, { useState } from "react";
import { InterviewRule, Dimension, Question } from "../types";
import { 
  Trash2, 
  RefreshCw, 
  Library, 
  AlertTriangle, 
  ChevronRight,
  Plus,
  Info
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { regenerateQuestion } from "../services/aiService";

interface Props {
  rule: InterviewRule;
  updateRule: (updates: Partial<InterviewRule>) => void;
}

export default function Step2QuestionConfig({ rule, updateRule }: Props) {
  const [isRegenerating, setIsRegenerating] = useState<string | null>(null);

  const handleDeleteQuestion = (questionId: string) => {
    updateRule({ questions: rule.questions.filter(q => q.id !== questionId) });
  };

  const handleRegenerate = async (questionId: string, dimensionId: string) => {
    const dimension = rule.dimensions.find(d => d.id === dimensionId);
    if (!dimension) return;
    
    setIsRegenerating(questionId);
    try {
      const newQuestion = await regenerateQuestion(dimension, rule.questions);
      updateRule({
        questions: rule.questions.map(q => q.id === questionId ? { ...newQuestion, id: questionId } : q)
      });
    } catch (error) {
      console.error("Failed to regenerate question", error);
    } finally {
      setIsRegenerating(null);
    }
  };

  const updateQuestion = (questionId: string, updates: Partial<Question>) => {
    updateRule({
      questions: rule.questions.map(q => q.id === questionId ? { ...q, ...updates } : q)
    });
  };

  return (
    <div className="space-y-8">
      {rule.useResume && (
        <div className="flex items-center gap-3 p-4 bg-amber-50 border border-amber-200 rounded-2xl text-amber-800 shadow-sm">
          <AlertTriangle className="w-5 h-5 shrink-0" />
          <p className="text-sm font-medium">
            ⚠️ 当前展示为示例题目，仅供检查考核维度与出题方向。实际面试题将根据候选人简历动态调整。
          </p>
        </div>
      )}

      <div className="space-y-4">
        <div className="flex items-center justify-between px-2">
          <h3 className="text-sm font-bold text-zinc-400 uppercase tracking-widest">考核维度</h3>
          <div className="flex items-center gap-3">
            <span className="text-xs font-semibold text-zinc-500">一键关闭全部追问</span>
            <button
              onClick={() => updateRule({ allFollowUpsDisabled: !rule.allFollowUpsDisabled })}
              className={`relative inline-flex h-6 w-11 items-center rounded-full transition-all focus:outline-none ${
                rule.allFollowUpsDisabled ? "bg-zinc-400" : "bg-indigo-600 shadow-lg shadow-indigo-200"
              }`}
            >
              <span
                className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                  rule.allFollowUpsDisabled ? "translate-x-1" : "translate-x-6"
                }`}
              />
            </button>
          </div>
        </div>
        
        <div className="flex flex-wrap gap-2">
          {rule.dimensions.map((dim) => (
            <div
              key={dim.id}
              className="px-4 py-2 bg-white border border-zinc-200 rounded-xl text-sm font-bold text-zinc-700 shadow-sm flex items-center gap-2"
            >
              <div className="w-1.5 h-1.5 bg-indigo-500 rounded-full" />
              {dim.name}
              <span className="text-[10px] text-zinc-400 font-medium">
                {rule.questions.filter(q => q.dimensionIds.includes(dim.id)).length}
              </span>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-white border border-zinc-200 rounded-3xl overflow-hidden shadow-sm">
        <table className="w-full border-collapse">
          <thead>
            <tr className="bg-zinc-50/50 border-b border-zinc-200">
              <th className="px-6 py-4 text-left text-xs font-bold text-zinc-400 uppercase tracking-wider w-1/2">面试题目</th>
              <th className="px-6 py-4 text-left text-xs font-bold text-zinc-400 uppercase tracking-wider">考核维度</th>
              <th className="px-6 py-4 text-right text-xs font-bold text-zinc-400 uppercase tracking-wider">操作</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-zinc-100">
            <AnimatePresence mode="popLayout">
              {rule.questions.map((q) => (
                <motion.tr
                  key={q.id}
                  layout
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="group hover:bg-zinc-50/50 transition-colors"
                >
                  <td className="px-6 py-6">
                    <div className="space-y-3">
                      <p className="text-zinc-800 font-medium leading-relaxed">
                        {isRegenerating === q.id ? (
                          <span className="flex items-center gap-2 text-zinc-400 italic">
                            <RefreshCw className="w-4 h-4 animate-spin" />
                            AI 正在重新生成题目...
                          </span>
                        ) : q.text}
                      </p>
                      
                      <div className={`flex items-center gap-6 transition-opacity ${rule.allFollowUpsDisabled ? "opacity-30 pointer-events-none" : ""}`}>
                        <div className="flex items-center gap-2">
                          <span className="text-[10px] font-bold text-zinc-400 uppercase">追问</span>
                          <button
                            onClick={() => updateQuestion(q.id, { allowFollowUp: !q.allowFollowUp })}
                            className={`relative inline-flex h-4 w-8 items-center rounded-full transition-colors ${
                              q.allowFollowUp ? "bg-emerald-500" : "bg-zinc-300"
                            }`}
                          >
                            <span className={`inline-block h-2.5 w-2.5 transform rounded-full bg-white transition-transform ${q.allowFollowUp ? "translate-x-4.5" : "translate-x-1"}`} />
                          </button>
                        </div>
                        {q.allowFollowUp && (
                          <div className="flex items-center gap-2">
                            <span className="text-[10px] font-bold text-zinc-400 uppercase">轮次</span>
                            <div className="flex items-center bg-zinc-100 rounded-lg scale-90 origin-left">
                              <button onClick={() => updateQuestion(q.id, { followUpCount: Math.max(1, q.followUpCount - 1) })} className="w-5 h-5 flex items-center justify-center text-zinc-500 hover:text-zinc-900">-</button>
                              <span className="w-6 text-center text-[10px] font-bold">{q.followUpCount}</span>
                              <button onClick={() => updateQuestion(q.id, { followUpCount: Math.min(5, q.followUpCount + 1) })} className="w-5 h-5 flex items-center justify-center text-zinc-500 hover:text-zinc-900">+</button>
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-6">
                    <div className="flex flex-wrap gap-1.5">
                      {q.dimensionIds.map(dimId => (
                        <span key={dimId} className="px-2 py-1 bg-indigo-50 text-indigo-600 text-[10px] font-bold rounded-md border border-indigo-100/50">
                          {rule.dimensions.find(d => d.id === dimId)?.name}
                        </span>
                      ))}
                    </div>
                  </td>
                  <td className="px-6 py-6 text-right">
                    <div className="flex items-center justify-end gap-1">
                      <button 
                        onClick={() => handleRegenerate(q.id, q.dimensionIds[0])}
                        className="p-2 text-zinc-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-xl transition-all"
                        title="AI 换一题"
                      >
                        <RefreshCw className="w-4 h-4" />
                      </button>
                      <button 
                        className="p-2 text-zinc-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-xl transition-all"
                        title="题库换题"
                      >
                        <Library className="w-4 h-4" />
                      </button>
                      <button 
                        onClick={() => handleDeleteQuestion(q.id)}
                        className="p-2 text-zinc-400 hover:text-red-600 hover:bg-red-50 rounded-xl transition-all"
                        title="删除题目"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </motion.tr>
              ))}
            </AnimatePresence>
          </tbody>
        </table>
        
        {rule.questions.length === 0 && (
          <div className="py-20 text-center space-y-4">
            <div className="w-16 h-16 bg-zinc-50 rounded-full flex items-center justify-center mx-auto">
              <AlertTriangle className="w-8 h-8 text-zinc-300" />
            </div>
            <p className="text-zinc-500 font-medium">暂无面试题目，请返回上一步重新生成</p>
          </div>
        )}
      </div>
    </div>
  );
}
