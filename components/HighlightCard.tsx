import { ReactNode } from "react";
import { FiMoreHorizontal } from "react-icons/fi";

interface HighlightCardProps {
  icon: ReactNode;
  title: string;
  subtitle: string;
  url: string;
}

export default function HighlightCard({ icon, title, subtitle, url }: HighlightCardProps) {
  return (
    <div className="w-full relative mt-6 ">
      {/* Label HIGHLIGHT */}
      <div className="absolute -top-3 left-4 bg-teal-100 dark:bg-teal-900/80 border border-teal-200 dark:border-teal-700 text-teal-600 dark:text-teal-300 text-[10px] font-bold tracking-wider px-3 py-1 rounded-full z-10 transition-colors duration-300">
        PORTFOLIO HIGHLIGHT
      </div>
      
      <a
        href={url}
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center p-4 w-full bg-teal-500/15 dark:bg-teal-500/10 backdrop-blur-md border border-teal-500/30 dark:border-teal-500/20 rounded-2xl shadow-[0_4px_30px_rgba(0,128,128,0.05)] transition-all duration-300 hover:scale-[1.02] active:scale-95 relative overflow-hidden"
      >
        <div className="shrink-0 flex items-center justify-center w-12 h-12 bg-teal-500 dark:bg-teal-600 rounded-xl shadow-sm text-white transition-colors duration-300">
          {icon}
        </div>
        <div className="ml-4 flex-1">
          <h3 className="text-[#1a202c] dark:text-white font-semibold text-[15px] leading-tight transition-colors duration-300">{title}</h3>
          <p className="text-teal-600 dark:text-teal-400 text-[13px] font-medium transition-colors duration-300">{subtitle}</p>
        </div>
        <div className="shrink-0 text-teal-600/50 dark:text-teal-400/50 transition-colors duration-300">
          <FiMoreHorizontal size={20} />
        </div>
      </a>
    </div>
  );
}