import React, { useState } from "react";
import { InterviewRule } from "../types";
import { 
  Languages, 
  UserCircle, 
  MessageSquare, 
  Bell,
  Sparkles,
  Eye,
  Mail,
  Smartphone
} from "lucide-react";
import DigitalHumanPicker from "./DigitalHumanPicker";
import { generateScript } from "../services/aiService";

interface Props {
  rule: InterviewRule;
  updateRule: (updates: Partial<InterviewRule>) => void;
}

export default function Step3RoomConfig({ rule, updateRule }: Props) {
  return (
    <div className="space-y-8 max-w-4xl mx-auto pb-12">
      {/* Language Setting */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="p-2 bg-indigo-50 rounded-lg">
            <Languages className="w-5 h-5 text-indigo-600" />
          </div>
          <h3 className="text-lg font-bold text-zinc-900">面试语言设置</h3>
        </div>
        <div className="max-w-xs">
          <select
            value={rule.language}
            onChange={(e) => updateRule({ language: e.target.value })}
            className="w-full px-4 py-2 rounded-xl border border-zinc-200 focus:ring-2 focus:ring-indigo-500 outline-none transition-all"
          >
            <option value="zh-CN">简体中文</option>
            <option value="en-US">English (US)</option>
            <option value="zh-HK">粤语 (香港)</option>
            <option value="ja-JP">日本語</option>
          </select>
        </div>
      </section>

      {/* Interview Mode */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="p-2 bg-violet-50 rounded-lg">
            <MessageSquare className="w-5 h-5 text-violet-600" />
          </div>
          <h3 className="text-lg font-bold text-zinc-900">面试模式</h3>
        </div>
        <div className="flex gap-4">
          <button
            onClick={() => updateRule({ interviewMode: "virtual" })}
            className={`flex-1 px-6 py-4 rounded-2xl border-2 transition-all text-left ${
              rule.interviewMode === "virtual"
                ? "border-indigo-600 bg-indigo-50/50 ring-4 ring-indigo-50"
                : "border-zinc-200 hover:border-zinc-300"
            }`}
          >
            <p className={`font-bold ${rule.interviewMode === "virtual" ? "text-indigo-600" : "text-zinc-900"}`}>虚拟面试官</p>
            <p className="text-xs text-zinc-500 mt-1">沉浸式数字人视频面试体验</p>
          </button>
          <button
            onClick={() => updateRule({ interviewMode: "voice" })}
            className={`flex-1 px-6 py-4 rounded-2xl border-2 transition-all text-left ${
              rule.interviewMode === "voice"
                ? "border-indigo-600 bg-indigo-50/50 ring-4 ring-indigo-50"
                : "border-zinc-200 hover:border-zinc-300"
            }`}
          >
            <p className={`font-bold ${rule.interviewMode === "voice" ? "text-indigo-600" : "text-zinc-900"}`}>纯语音</p>
            <p className="text-xs text-zinc-500 mt-1">专注语音流/文字流互动</p>
          </button>
        </div>
      </section>

      {/* Interviewer Config - Only show if mode is virtual */}
      {rule.interviewMode === "virtual" && (
        <section className="space-y-4 animate-in fade-in slide-in-from-top-2 duration-300">
          <div className="flex items-center gap-2">
            <div className="p-2 bg-emerald-50 rounded-lg">
              <UserCircle className="w-5 h-5 text-emerald-600" />
            </div>
            <h3 className="text-lg font-bold text-zinc-900">面试官形象配置</h3>
          </div>
          <div className="space-y-4">
            <p className="text-sm font-medium text-zinc-500">选择数字人形象</p>
            <DigitalHumanPicker
              selectedId={rule.selectedDigitalHumanId}
              onSelect={(id) => updateRule({ selectedDigitalHumanId: id })}
            />
          </div>
        </section>
      )}

      {/* Scripts */}
      <section className="space-y-6">
        <div className="flex items-center gap-2">
          <div className="p-2 bg-amber-50 rounded-lg">
            <MessageSquare className="w-5 h-5 text-amber-600" />
          </div>
          <h3 className="text-lg font-bold text-zinc-900">面试话术配置</h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <label className="text-sm font-semibold text-zinc-700">开场白</label>
            <textarea
              value={rule.openingScript}
              onChange={(e) => updateRule({ openingScript: e.target.value })}
              placeholder="请输入面试开场欢迎语..."
              rows={5}
              className="w-full px-4 py-3 rounded-xl border border-zinc-200 focus:ring-2 focus:ring-indigo-500 outline-none transition-all resize-none text-sm leading-relaxed"
            />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-semibold text-zinc-700">结束语</label>
            <textarea
              value={rule.closingScript}
              onChange={(e) => updateRule({ closingScript: e.target.value })}
              placeholder="请输入面试结束感谢语..."
              rows={5}
              className="w-full px-4 py-3 rounded-xl border border-zinc-200 focus:ring-2 focus:ring-indigo-500 outline-none transition-all resize-none text-sm leading-relaxed"
            />
          </div>
        </div>
      </section>

      {/* Notifications */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="p-2 bg-blue-50 rounded-lg">
              <Bell className="w-5 h-5 text-blue-600" />
            </div>
            <h3 className="text-lg font-bold text-zinc-900">面试通知设置</h3>
          </div>
          <button
            onClick={() => updateRule({ sendNotifications: !rule.sendNotifications })}
            className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus:outline-none ${
              rule.sendNotifications ? "bg-indigo-600" : "bg-zinc-300"
            }`}
          >
            <span
              className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                rule.sendNotifications ? "translate-x-6" : "translate-x-1"
              }`}
            />
          </button>
        </div>

        {rule.sendNotifications && (
          <div className="p-6 bg-zinc-50 rounded-2xl border border-zinc-100 space-y-6 animate-in fade-in slide-in-from-top-2 duration-300">
            <div className="flex flex-wrap gap-6">
              <label className="flex items-center gap-3 cursor-pointer group">
                <input
                  type="checkbox"
                  checked={rule.notificationMethods.includes("sms")}
                  onChange={(e) => {
                    const methods = e.target.checked
                      ? [...rule.notificationMethods, "sms"]
                      : rule.notificationMethods.filter((m) => m !== "sms");
                    updateRule({ notificationMethods: methods as ("sms" | "email")[] });
                  }}
                  className="w-5 h-5 rounded border-zinc-300 text-indigo-600 focus:ring-indigo-500"
                />
                <div className="flex items-center gap-2">
                  <Smartphone className="w-4 h-4 text-zinc-400 group-hover:text-indigo-600 transition-colors" />
                  <span className="text-sm font-medium text-zinc-700">短信通知</span>
                </div>
              </label>

              <label className="flex items-center gap-3 cursor-pointer group">
                <input
                  type="checkbox"
                  checked={rule.notificationMethods.includes("email")}
                  onChange={(e) => {
                    const methods = e.target.checked
                      ? [...rule.notificationMethods, "email"]
                      : rule.notificationMethods.filter((m) => m !== "email");
                    updateRule({ notificationMethods: methods as ("sms" | "email")[] });
                  }}
                  className="w-5 h-5 rounded border-zinc-300 text-indigo-600 focus:ring-indigo-500"
                />
                <div className="flex items-center gap-2">
                  <Mail className="w-4 h-4 text-zinc-400 group-hover:text-indigo-600 transition-colors" />
                  <span className="text-sm font-medium text-zinc-700">邮件通知</span>
                </div>
              </label>
            </div>

            <div className="flex items-center justify-between p-4 bg-white rounded-xl border border-zinc-200">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-zinc-50 rounded-lg">
                  <Eye className="w-4 h-4 text-zinc-400" />
                </div>
                <span className="text-sm font-medium text-zinc-600">预览通知模板</span>
              </div>
              <button className="text-xs font-bold text-indigo-600 hover:underline">查看详情</button>
            </div>
          </div>
        )}
      </section>
    </div>
  );
}
