import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  LayoutDashboard, ShieldCheck, TrendingUp,
  Settings, Search, ChevronLeft, Sun, Moon
} from 'lucide-react';
import { cn } from '@/utils/cn';
import { useThemeStore } from '@/hooks/useThemeStore';

// Tipado para las props del Layout
interface LayoutProps {
  children: React.ReactNode;
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

// Componente de Item del Sidebar con lógica de clic
const SidebarItem = ({ icon: Icon, label, isOpen, active, onClick }: any) => (
  <div
    onClick={onClick}
    className={cn(
      "flex items-center p-3 mb-2 cursor-pointer rounded-xl transition-all duration-300 group",
      active
        ? "bg-cyan-500/10 text-cyan-500 dark:text-cyan-400 border border-cyan-500/10 shadow-[0_0_15px_rgba(34,211,238,0.1)]"
        : "text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-white/5 hover:text-slate-900 dark:hover:text-slate-100"
    )}
  >
    <Icon className={cn("w-5 h-5", active && "drop-shadow-[0_0_8px_rgba(34,211,238,0.5)]")} />
    {isOpen && (
      <motion.span
        initial={{ opacity: 0, x: -10 }}
        animate={{ opacity: 1, x: 0 }}
        className="ml-4 font-medium"
      >
        {label}
      </motion.span>
    )}
  </div>
);

export const DashboardLayout: React.FC<LayoutProps> = ({ children, activeTab, setActiveTab }) => {
  const [isOpen, setIsOpen] = useState(true);
  const { isDarkMode, toggleTheme } = useThemeStore();

  return (
    <div className="flex h-screen w-full bg-slate-50 dark:bg-brand-black transition-colors duration-300">

      {/* SIDEBAR DESKTOP */}
      <motion.aside
        animate={{ width: isOpen ? 260 : 80 }}
        className="hidden md:flex h-full border-r border-slate-200 dark:border-white/5 bg-white/80 dark:bg-[#0d0f14]/50 backdrop-blur-2xl flex-col p-4 relative z-50 shadow-xl"
      >
        <div className="flex items-center justify-between mb-10 px-2">
          {isOpen && (
            <h1 className="text-xl font-black bg-gradient-to-r from-cyan-600 to-blue-600 dark:from-cyan-400 dark:to-blue-500 bg-clip-text text-transparent italic tracking-tighter">
              SHIELD.AI
            </h1>
          )}
          <button onClick={() => setIsOpen(!isOpen)} className="p-1.5 hover:bg-slate-100 dark:hover:bg-white/10 rounded-lg text-slate-500 transition-colors">
            <ChevronLeft className={cn("w-5 h-5 transition-transform", !isOpen && "rotate-180")} />
          </button>
        </div>

        <nav className="flex-1">
          <SidebarItem
            icon={LayoutDashboard}
            label="Market"
            isOpen={isOpen}
            active={activeTab === 'market'}
            onClick={() => setActiveTab('market')}
          />
          <SidebarItem
            icon={TrendingUp}
            label="AI Analytics"
            isOpen={isOpen}
            active={activeTab === 'analytics'}
            onClick={() => setActiveTab('analytics')}
          />
          <SidebarItem
            icon={ShieldCheck}
            label="Wallet Safety"
            isOpen={isOpen}
            active={activeTab === 'safety'}
            onClick={() => setActiveTab('safety')}
          />
         
        </nav>

        <SidebarItem
            icon={Settings}
            label="Settings"
            isOpen={isOpen}
            active={activeTab === 'settings'}
            onClick={() => setActiveTab('settings')}
          />
      </motion.aside>

      {/* MAIN CONTENT AREA */}
      <div className="flex-1 flex flex-col overflow-hidden w-full">
        <header className="h-20 border-b border-slate-200 dark:border-white/5 flex items-center justify-between px-4 md:px-8 bg-white/50 dark:bg-brand-black/80 backdrop-blur-md shrink-0 z-40">
          <div className="flex-1 max-w-xl relative group">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 group-focus-within:text-cyan-500" />
            <input
              type="text"
              placeholder="Search secure assets..."
              className="w-full bg-slate-100 dark:bg-white/5 border border-slate-200 dark:border-white/10 rounded-xl py-2 pl-10 pr-4 focus:outline-none focus:border-cyan-500/50 text-sm text-slate-900 dark:text-slate-100 transition-all"
            />
          </div>

          <div className="flex items-center gap-2 md:gap-4 ml-4">
            <button
              onClick={toggleTheme}
              className="p-2.5 rounded-xl bg-slate-100 dark:bg-white/5 hover:bg-slate-200 dark:hover:bg-white/10 transition-all border border-transparent dark:hover:border-white/10 shadow-sm"
            >
              {isDarkMode ? <Sun className="w-5 h-5 text-yellow-500" /> : <Moon className="w-5 h-5 text-slate-600" />}
            </button>
            <div className="h-10 w-10 rounded-full bg-gradient-to-br from-cyan-500 to-blue-600 p-[1.5px] shrink-0 cursor-pointer hover:scale-105 transition-transform">
              <div className="h-full w-full rounded-full bg-white dark:bg-brand-black flex items-center justify-center">
                <span className="font-bold text-[10px] text-slate-900 dark:text-white">BS</span>
              </div>
            </div>
          </div>
        </header>

        <main className="flex-1 overflow-y-auto p-4 md:p-8 custom-scrollbar bg-transparent">
          {children}
        </main>
      </div>
    </div>
  );
};