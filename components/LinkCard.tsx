import { ReactNode } from "react";
import { FiMoreHorizontal } from "react-icons/fi";

interface LinkCardProps {
  icon: ReactNode;
  title: string;
  subtitle: string;
  url: string;
}

export default function LinkCard({ icon, title, subtitle, url }: LinkCardProps) {
  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className="flex items-center p-4 mb-4 w-full bg-white/60 dark:bg-slate-800/60 backdrop-blur-md border border-white/50 dark:border-slate-700/50 rounded-2xl shadow-[0_4px_30px_rgba(0,0,0,0.05)] transition-all duration-300 hover:scale-[1.02] active:scale-95"
    >
      <div className="shrink-0 flex items-center justify-center w-12 h-12 bg-white dark:bg-slate-700 rounded-xl shadow-sm transition-colors duration-300">
        {icon}
      </div>
      <div className="ml-4 flex-1">
        <h3 className="text-[#1a202c] dark:text-white font-semibold text-[15px] leading-tight transition-colors duration-300">{title}</h3>
        <p className="text-[#4a5568] dark:text-gray-300 text-[13px] font-medium transition-colors duration-300">{subtitle}</p>
      </div>
      <div className="shrink-0 text-gray-400 dark:text-gray-500 transition-colors duration-300">
        <FiMoreHorizontal size={20} />
      </div>
    </a>
  );
}