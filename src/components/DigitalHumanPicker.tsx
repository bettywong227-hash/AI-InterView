import React from "react";
import { DigitalHuman } from "../types";
import { Check, Play } from "lucide-react";

const DIGITAL_HUMANS: DigitalHuman[] = [
  { id: "1", name: "商务男", type: "male", avatarUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=400&h=600&auto=format&fit=crop" },
  { id: "2", name: "亲和女", type: "female", avatarUrl: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=400&h=600&auto=format&fit=crop" },
  { id: "3", name: "专业女", type: "female", avatarUrl: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=400&h=600&auto=format&fit=crop" },
  { id: "4", name: "稳重男", type: "male", avatarUrl: "https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=400&h=600&auto=format&fit=crop" },
];

interface Props {
  selectedId?: string;
  onSelect: (id: string) => void;
}

export default function DigitalHumanPicker({ selectedId, onSelect }: Props) {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
      {DIGITAL_HUMANS.map((human) => (
        <button
          key={human.id}
          onClick={() => onSelect(human.id)}
          className={`group relative aspect-[3/4] rounded-2xl overflow-hidden border-2 transition-all ${
            selectedId === human.id
              ? "border-indigo-600 ring-4 ring-indigo-50"
              : "border-transparent hover:border-zinc-200"
          }`}
        >
          <img
            src={human.avatarUrl}
            alt={human.name}
            className="w-full h-full object-cover transition-transform group-hover:scale-110"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
          
          <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between">
            <span className="text-xs font-bold text-white">{human.name}</span>
            <div className="p-1.5 bg-white/20 backdrop-blur-md rounded-full text-white hover:bg-white/40 transition-colors">
              <Play className="w-3 h-3 fill-current" />
            </div>
          </div>

          {selectedId === human.id && (
            <div className="absolute top-3 right-3 w-6 h-6 bg-indigo-600 rounded-full flex items-center justify-center text-white shadow-lg">
              <Check className="w-4 h-4" />
            </div>
          )}
        </button>
      ))}
    </div>
  );
}
