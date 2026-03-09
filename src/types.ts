export enum JobLevel {
  Junior = "初级",
  Middle = "中级",
  Senior = "高级",
  Expert = "专家",
}

export interface Dimension {
  id: string;
  name: string;
}

export interface Question {
  id: string;
  text: string;
  dimensionIds: string[];
  allowFollowUp: boolean;
  followUpCount: number;
}

export interface DigitalHuman {
  id: string;
  name: string;
  type: "male" | "female";
  avatarUrl: string;
  previewVideoUrl?: string;
}

export interface InterviewRule {
  // Step 1
  jobName: string;
  jobLevel: JobLevel | string;
  jobDescription: string;
  jobRequirements: string;
  useResume: boolean;

  // Step 2
  dimensions: Dimension[];
  questions: Question[];
  allFollowUpsDisabled: boolean;

  // Step 3
  language: string;
  interviewMode: "virtual" | "voice";
  showInterviewer: boolean;
  selectedDigitalHumanId?: string;
  openingScript: string;
  closingScript: string;
  sendNotifications: boolean;
  notificationMethods: ("sms" | "email")[];
}

export const DEFAULT_RULE: InterviewRule = {
  jobName: "",
  jobLevel: JobLevel.Junior,
  jobDescription: "",
  jobRequirements: "",
  useResume: false,
  dimensions: [],
  questions: [],
  allFollowUpsDisabled: false,
  language: "zh-CN",
  interviewMode: "virtual",
  showInterviewer: true,
  selectedDigitalHumanId: "1",
  openingScript: "你好，欢迎参加本次面试。我是你的AI面试官，今天我们将围绕岗位需求进行一些交流，请放轻松，如实回答即可。准备好了吗？我们现在开始。",
  closingScript: "好的，今天的面试到这里就结束了。非常感谢你的参与，你的表现我们会认真评估。后续HR会通过邮件或短信与你联系，祝你生活愉快，再见。",
  sendNotifications: false,
  notificationMethods: ["email"],
};
