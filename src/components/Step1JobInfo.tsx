import React from "react";
import { InterviewRule, JobLevel } from "../types";
import { AlertCircle } from "lucide-react";

interface Props {
  rule: InterviewRule;
  updateRule: (updates: Partial<InterviewRule>) => void;
}

export default function Step1JobInfo({ rule, updateRule }: Props) {
  return (
    <div className="space-y-6 max-w-3xl mx-auto">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-2">
          <label className="block text-sm font-medium text-zinc-700">岗位名称</label>
          <input
            type="text"
            value={rule.jobName}
            onChange={(e) => updateRule({ jobName: e.target.value })}
            placeholder="例如：高级Java开发工程师"
            className="w-full px-4 py-2 rounded-lg border border-zinc-200 focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition-all"
            maxLength={50}
          />
        </div>
        <div className="space-y-2">
          <label className="block text-sm font-medium text-zinc-700">岗位职级</label>
          <select
            value={rule.jobLevel}
            onChange={(e) => updateRule({ jobLevel: e.target.value })}
            className="w-full px-4 py-2 rounded-lg border border-zinc-200 focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition-all"
          >
            {Object.values(JobLevel).map((level) => (
              <option key={level} value={level}>
                {level}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="space-y-2">
        <label className="block text-sm font-medium text-zinc-700">岗位职责 (JD)</label>
        <textarea
          value={rule.jobDescription}
          onChange={(e) => updateRule({ jobDescription: e.target.value })}
          placeholder="请输入岗位核心职责..."
          rows={5}
          className="w-full px-4 py-2 rounded-lg border border-zinc-200 focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition-all resize-none"
          maxLength={2000}
        />
      </div>

      <div className="space-y-2">
        <label className="block text-sm font-medium text-zinc-700">岗位要求</label>
        <textarea
          value={rule.jobRequirements}
          onChange={(e) => updateRule({ jobRequirements: e.target.value })}
          placeholder="请输入任职要求，如技术栈、工作经验等..."
          rows={5}
          className="w-full px-4 py-2 rounded-lg border border-zinc-200 focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition-all resize-none"
          maxLength={2000}
        />
      </div>

      <div className="p-4 bg-zinc-50 rounded-xl border border-zinc-100 space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h4 className="text-sm font-semibold text-zinc-900">简历出题设置</h4>
            <p className="text-xs text-zinc-500">是否需要结合候选人简历动态生成面试题？</p>
          </div>
          <button
            onClick={() => updateRule({ useResume: !rule.useResume })}
            className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus:outline-none ${
              rule.useResume ? "bg-indigo-600" : "bg-zinc-300"
            }`}
          >
            <span
              className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                rule.useResume ? "translate-x-6" : "translate-x-1"
              }`}
            />
          </button>
        </div>

        {rule.useResume && (
          <div className="flex gap-3 p-3 bg-indigo-50 rounded-lg border border-indigo-100">
            <AlertCircle className="w-5 h-5 text-indigo-600 shrink-0" />
            <p className="text-xs text-indigo-700 leading-relaxed">
              当前因无具体候选人简历，下一步生成的题目仅为【示例题目】供您参考维度。最终面试时，AI将结合每位候选人的真实简历动态生成专属题目。
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
