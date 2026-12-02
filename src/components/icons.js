import {
  Users, Sparkles, Brain, Wrench, Code, CircleX, Eye, ShieldCheck, Gavel,
  Lightbulb, Rocket, Target, Trophy, Mic, MessageSquare, Scale, Handshake,
} from "lucide-react";

// Content files refer to icons by name (string). Add more here if you need them.
export const iconMap = {
  Users, Sparkles, Brain, Wrench, Code, CircleX, Eye, ShieldCheck, Gavel,
  Lightbulb, Rocket, Target, Trophy, Mic, MessageSquare, Scale, Handshake,
};

export const getIcon = (name) => iconMap[name] || Sparkles;
