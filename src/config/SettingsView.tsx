import { useThemeStore } from '@/hooks/useThemeStore';
import { Shield, Brain, Cpu } from 'lucide-react';

export const SettingsView = () => {
  const { isDarkMode, toggleTheme } = useThemeStore();

  return (
    <div className="max-w-4xl space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <header>
        <h2 className="text-3xl font-bold dark:text-white uppercase italic tracking-tighter">System Configuration</h2>
        <p className="text-slate-500 text-sm">Ajusta los parámetros del núcleo de análisis y seguridad.</p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Card: Interfaz */}
        <div className="p-6 rounded-[2rem] border border-slate-200 dark:border-white/5 bg-white dark:bg-white/5">
          <div className="flex items-center gap-3 mb-6">
            <Cpu className="text-cyan-500" size={20} />
            <h3 className="font-bold">Interfaz & Rendimiento</h3>
          </div>
          <div className="flex items-center justify-between p-4 bg-slate-50 dark:bg-black/20 rounded-2xl">
            <span className="text-sm font-medium">Modo Oscuro de Alta Densidad</span>
            <button 
              onClick={toggleTheme}
              className="w-12 h-6 rounded-full bg-slate-200 dark:bg-cyan-500/20 relative transition-colors"
            >
              <div className={`absolute top-1 w-4 h-4 rounded-full transition-all ${isDarkMode ? 'right-1 bg-cyan-400' : 'left-1 bg-slate-400'}`} />
            </button>
          </div>
        </div>

        {/* Card: IA & API */}
        <div className="p-6 rounded-[2rem] border border-slate-200 dark:border-white/5 bg-white dark:bg-white/5">
          <div className="flex items-center gap-3 mb-6">
            <Brain className="text-purple-500" size={20} />
            <h3 className="font-bold">Agente de IA</h3>
          </div>
          <div className="space-y-4">
             <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest">Modelo Seleccionado</label>
             <select className="w-full bg-slate-50 dark:bg-black/40 border border-slate-200 dark:border-white/10 rounded-xl p-3 text-xs outline-none focus:border-purple-500/50 transition-all">
                <option>Gemini 3 Flash Preview (Optimized)</option>
                <option>Gemini 1.5 Pro (Deep Analysis)</option>
             </select>
          </div>
        </div>
      </div>

      {/* Card: Seguridad (Backend Simulado) */}
      <div className="p-8 rounded-[2rem] border border-cyan-500/20 bg-cyan-500/5">
        <div className="flex items-center gap-3 mb-4">
          <Shield className="text-cyan-500" size={24} />
          <h3 className="font-bold text-xl">Escudo Heurístico</h3>
        </div>
        <p className="text-sm text-slate-500 mb-6 italic">Define la sensibilidad del escáner de billeteras y contratos inteligentes.</p>
        <input type="range" className="w-full accent-cyan-500" />
        <div className="flex justify-between text-[10px] font-bold text-slate-400 mt-2 uppercase tracking-tighter">
          <span>Baja (Más velocidad)</span>
          <span>Alta (Máximo Rigor)</span>
        </div>
      </div>
    </div>
  );
};