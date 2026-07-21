'use client';

import Image from "next/image";
import LinkCard from "@/components/LinkCard";
import HighlightCard from "@/components/HighlightCard";
import { 
  FaLinkedin, 
  FaGithub, 
  FaInstagram, 
  FaFilePdf, 
  FaGlobe, 
  FaBox,
  FaQrcode,
  FaShareAlt,
  FaMoon,
  FaSun, // <-- Jangan lupa import ikon matahari
  FaEnvelope
} from "react-icons/fa";
import { useEffect, useState } from "react";

export default function Home() {

  // 1. DECLARE STATE DULU DI ATAS
  const [isDarkMode, setIsDarkMode] = useState(false);

  // 2. BARU PANGGIL USE-EFFECT
  useEffect(() => {
    // Kalau sistemnya udah dark mode, set state ke true dan kasih class dark
    if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
      setIsDarkMode(true);
      document.documentElement.classList.add('dark');
    }
  }, []);

  // Fungsi buat ganti tema saat diklik
  const toggleTheme = () => {
    if (isDarkMode) {
      document.documentElement.classList.remove('dark');
      document.documentElement.classList.add('light');
      setIsDarkMode(false);
    } else {
      document.documentElement.classList.remove('light');
      document.documentElement.classList.add('dark');
      setIsDarkMode(true);
    }
  };
  
  return (
    <>
    {/* 3. TAMBAHIN PREFIX dark: BUAT WARNA BACKGROUND-NYA */}
    
    <main className="min-h-screen bg-linear-to-br from-[#e0f2f1] via-[#e3f2fd] to-[#f3e5f5] dark:from-slate-900 dark:via-slate-800 dark:to-slate-900 font-sans pb-10 transition-colors duration-500">
      <div className="max-w-md mx-auto relative px-4 pt-6">
        
        {/* Top Navigation Icons */}
        <div className="flex justify-between items-center mb-8">
          <button 
            className="p-3 bg-white/40 dark:bg-black/30 backdrop-blur-sm rounded-full text-gray-700 dark:text-gray-300 hover:bg-white/60 dark:hover:bg-black/50 transition-all shadow-sm"
            aria-label="Dark Mode"
            onClick={toggleTheme}
          >
            {/* Ganti ikon sesuai state */}
            {isDarkMode ? <FaSun size={18} /> : <FaMoon size={18} />}
          </button>
          
          <a 
            href="mailto:ahmadfadilah.fd@gmail.com?subject=Halo Fadil, saya tertarik untuk kolaborasi!"
            className="flex items-center gap-2 px-4 py-2 bg-white/40 dark:bg-black/30 backdrop-blur-sm rounded-full text-gray-700 dark:text-gray-300 hover:bg-white/60 dark:hover:bg-black/50 transition-all shadow-sm font-medium text-sm"
            aria-label="Kirim Email"
          >
            <FaEnvelope size={16} />
            <span>Contact Me</span>
          </a>
        </div>

        {/* Profile Section */}
        <div className="flex flex-col items-center mb-8">
          <div className="relative mb-4 flex items-center justify-center p-3">
            
            {/* Pattern 1: Glowing Blob Background */}
            <div className="absolute inset-0 bg-linear-to-tr from-teal-300 to-purple-300 dark:from-teal-700 dark:to-purple-900 rounded-full blur-xl opacity-50 animate-pulse transition-colors duration-500"></div>
            
            {/* Pattern 2: Rotating Dashed Ring */}
            <div className="absolute inset-0 border-[3px] border-dashed border-white/60 dark:border-white/20 rounded-full animate-[spin_15s_linear_infinite] transition-colors duration-500"></div>
            
            {/* Main Avatar */}
            <div className="relative z-10 w-40 h-40 rounded-full border-4 border-white/80 dark:border-slate-800 overflow-hidden shadow-xl transition-colors duration-500">
              <Image 
                src="/Ahmad-Fadilah.png" 
                alt="Ahmad Fadilah" 
                width={200} 
                height={200} 
                className="object-cover"
              />
            </div>
          </div>
          
          {/* 4. TAMBAHIN PREFIX dark: BUAT WARNA TEKS */}
          <h1 className="text-2xl font-bold text-[#1a202c] dark:text-white tracking-tight mt-2 transition-colors duration-500">Ahmad Fadilah</h1>
          <p className="text-[#4a5568] dark:text-gray-400 text-sm font-medium mt-1 transition-colors duration-500">Software Engineer & Tech Enthusiast</p>
        </div>

        {/* Links Section */}
        <div className="flex flex-col w-full">
          <LinkCard 
            icon={<FaLinkedin color="#0a66c2" size={24} />}
            title="Ahmad Fadilah"
            subtitle="Let's Connect"
            url="https://www.linkedin.com/in/ahmadfadilah-fadil/"
          />
          <LinkCard 
            icon={<FaGithub color="#181717" size={24} />}
            title="Fadil Codes"
            subtitle="Code Repositories"
            url="https://github.com/fadilcodes"
          />
          <LinkCard 
            icon={<FaInstagram color="#E1306C" size={24} />}
            title="@fadillmd_"
            subtitle="Follow Me"
            url="https://www.instagram.com/fadillmd_/"
          />
          <LinkCard 
            icon={<FaFilePdf color="#8e44ad" size={24} />}
            title="Download CV PDF"
            subtitle="Resume Ahmad Fadilah"
            url="https://drive.google.com/file/d/1wj4nx739f-Y4hvyUcdMZaCYVY9V4_0yh/view?usp=sharing"
          />
          <LinkCard 
            icon={<FaGlobe color="#16a085" size={24} />}
            title="Website Portfolio"
            subtitle="Web Development"
            url="https://fadilweb.my.id/"
          />

          <HighlightCard 
            icon={<FaBox size={22} />}
            title="Rute Aman"
            subtitle="Aplikasi Website Rute Aman untuk Perjalanan Anda"
            url="https://ruteaman.fadilweb.my.id/"
          />

          <HighlightCard 
            icon={<FaBox size={22} />}
            title="Toko Konix"
            subtitle="Aplikasi Website Toko Konix untuk Belanja Online"
            url="https://tokokonix.fadilweb.my.id/"
          />
        </div>

        {/* Footer */}
        <div className="mt-8 text-center text-xs font-medium text-gray-500/80 dark:text-gray-400 transition-colors duration-500">
          <p>Ahmad Fadilah | 2026</p>
          <p className="mt-1">Create by fadil</p>
        </div>

      </div>
    </main>

  </>
  );
}