import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  ChevronRight, 
  ChevronLeft, 
  CheckCircle2, 
  Sparkles,
  Loader2,
  Save
} from "lucide-react";
import { InterviewRule, DEFAULT_RULE } from "./types";
import Step1JobInfo from "./components/Step1JobInfo";
import Step2QuestionConfig from "./components/Step2QuestionConfig";
import Step3RoomConfig from "./components/Step3RoomConfig";
import { generateInterviewContent } from "./services/aiService";

const STEPS = [
  { id: 1, title: "岗位信息", description: "配置基础信息与出题偏好" },
  { id: 2, title: "题目配置", description: "审核与调整AI生成的题目" },
  { id: 3, title: "面试间配置", description: "配置外观、语言及话术" },
];

export default function App() {
  const [currentStep, setCurrentStep] = useState(1);
  const [rule, setRule] = useState<InterviewRule>(() => {
    const saved = localStorage.getItem("ai_interview_rule_draft");
    return saved ? JSON.parse(saved) : DEFAULT_RULE;
  });
  const [isLoading, setIsLoading] = useState(false);
  const [loadingStatus, setLoadingStatus] = useState("");

  useEffect(() => {
    localStorage.setItem("ai_interview_rule_draft", JSON.stringify(rule));
  }, [rule]);

  const updateRule = (updates: Partial<InterviewRule>) => {
    setRule((prev) => ({ ...prev, ...updates }));
  };

  const handleNext = async () => {
    if (currentStep === 1) {
      if (!rule.jobName || !rule.jobDescription || !rule.jobRequirements) {
        alert("请填写完整的岗位信息");
        return;
      }

      setIsLoading(true);
      setLoadingStatus("AI 正在为您解析岗位...");
      
      try {
        // Simulate step-by-step loading for better UX
        setTimeout(() => setLoadingStatus("正在提取考核维度..."), 1500);
        setTimeout(() => setLoadingStatus("正在生成对应题目..."), 3000);
        
        const { dimensions, questions } = await generateInterviewContent(rule);
        updateRule({ dimensions, questions });
        setCurrentStep(2);
      } catch (error) {
        console.error("Failed to generate content", error);
        alert("AI 生成题目超时，请重试");
      } finally {
        setIsLoading(false);
      }
    } else if (currentStep === 2) {
      // Check if each dimension has at least one question
      const dimensionsWithNoQuestions = rule.dimensions.filter(dim => 
        !rule.questions.some(q => q.dimensionIds.includes(dim.id))
      );

      if (dimensionsWithNoQuestions.length > 0) {
        alert(`以下维度下无面试题：${dimensionsWithNoQuestions.map(d => d.name).join(", ")}。请添加或重新生成题目。`);
        return;
      }
      setCurrentStep(3);
    } else {
      // Finish
      alert("面试规则已成功发布！");
      console.log("Final Rule:", rule);
    }
  };

  const handleBack = () => {
    setCurrentStep((prev) => Math.max(1, prev - 1));
  };

  return (
    <div className="min-h-screen bg-[#F8F9FB] text-zinc-900 font-sans selection:bg-indigo-100 selection:text-indigo-900">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-xl border-bottom border-zinc-200">
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center">
              <Sparkles className="w-5 h-5 text-white" />
            </div>
            <h1 className="text-lg font-bold tracking-tight">AI 面试规则创建</h1>
          </div>
          
          <div className="flex items-center gap-4">
            <button className="text-sm font-medium text-zinc-500 hover:text-zinc-900 transition-colors">
              保存草稿
            </button>
            <div className="h-4 w-px bg-zinc-200" />
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" />
              <span className="text-xs font-medium text-zinc-400">自动保存中</span>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-8">
        {/* Step Indicator */}
        <div className="mb-12">
          <div className="flex items-center justify-between max-w-3xl mx-auto relative">
            {/* Progress Line */}
            <div className="absolute top-5 left-0 w-full h-0.5 bg-zinc-200 -z-10" />
            <motion.div 
              className="absolute top-5 left-0 h-0.5 bg-indigo-600 -z-10 transition-all duration-500"
              initial={{ width: "0%" }}
              animate={{ width: `${((currentStep - 1) / (STEPS.length - 1)) * 100}%` }}
            />

            {STEPS.map((step) => (
              <div key={step.id} className="flex flex-col items-center gap-3">
                <div 
                  className={`w-12 h-12 rounded-full flex items-center justify-center border-2 transition-all duration-500 relative ${
                    currentStep >= step.id 
                      ? "bg-gradient-to-br from-blue-500 to-indigo-600 border-transparent text-white shadow-xl shadow-indigo-200 scale-110" 
                      : "bg-white border-zinc-200 text-zinc-400"
                  }`}
                >
                  {currentStep === step.id && (
                    <motion.div 
                      layoutId="step-glow"
                      className="absolute inset-0 rounded-full bg-indigo-400 blur-md -z-10 opacity-50"
                      initial={{ scale: 0.8 }}
                      animate={{ scale: 1.2 }}
                      transition={{ repeat: Infinity, repeatType: "reverse", duration: 2 }}
                    />
                  )}
                  {currentStep > step.id ? (
                    <CheckCircle2 className="w-6 h-6" />
                  ) : (
                    <span className="text-sm font-black">{step.id}</span>
                  )}
                </div>
                <div className="text-center">
                  <p className={`text-sm font-black transition-colors ${currentStep >= step.id ? "text-zinc-900" : "text-zinc-400"}`}>
                    {step.title}
                  </p>
                  <p className="text-[10px] font-bold text-zinc-400 hidden sm:block">
                    {step.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Content Area */}
        <div className="min-h-[60vh]">
          <AnimatePresence mode="wait">
            {isLoading ? (
              <motion.div
                key="loading"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 1.05 }}
                className="flex flex-col items-center justify-center py-24 space-y-6"
              >
                <div className="relative">
                  <div className="w-24 h-24 border-4 border-indigo-100 rounded-full" />
                  <div className="absolute inset-0 w-24 h-24 border-4 border-indigo-600 border-t-transparent rounded-full animate-spin" />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <Sparkles className="w-8 h-8 text-indigo-600 animate-pulse" />
                  </div>
                </div>
                <div className="text-center space-y-2">
                  <h3 className="text-xl font-bold text-zinc-900">{loadingStatus}</h3>
                  <p className="text-sm text-zinc-500">这可能需要几秒钟，请稍候...</p>
                </div>
              </motion.div>
            ) : (
              <motion.div
                key={currentStep}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3, ease: "easeOut" }}
              >
                {currentStep === 1 && <Step1JobInfo rule={rule} updateRule={updateRule} />}
                {currentStep === 2 && <Step2QuestionConfig rule={rule} updateRule={updateRule} />}
                {currentStep === 3 && <Step3RoomConfig rule={rule} updateRule={updateRule} />}
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Footer Actions */}
        {!isLoading && (
          <div className="mt-12 flex items-center justify-between pt-8 border-t border-zinc-200">
            <button
              onClick={handleBack}
              disabled={currentStep === 1}
              className={`flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-bold transition-all ${
                currentStep === 1 
                  ? "opacity-0 pointer-events-none" 
                  : "text-zinc-600 hover:bg-zinc-100"
              }`}
            >
              <ChevronLeft className="w-5 h-5" />
              上一步
            </button>

            <button
              onClick={handleNext}
              className="flex items-center gap-2 px-8 py-3 bg-indigo-600 text-white rounded-xl text-sm font-bold shadow-xl shadow-indigo-200 hover:bg-indigo-700 hover:shadow-indigo-300 transition-all active:scale-95"
            >
              {currentStep === 3 ? (
                <>
                  <Save className="w-5 h-5" />
                  完成并发布
                </>
              ) : (
                <>
                  下一步
                  <ChevronRight className="w-5 h-5" />
                </>
              )}
            </button>
          </div>
        )}
      </main>
    </div>
  );
}
