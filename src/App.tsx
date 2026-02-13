import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useThemeStore } from '@/hooks/useThemeStore';
import { DashboardLayout } from '@/layouts/DashboardLayout';
import { MarketTable } from '@/features/market/MarketTable';
import { WalletChecker } from '@/features/wallet-shield/WalletChecker';
import { AIAnalyst } from '@/features/analytics/AIAnalyst';
import { ShieldCheck, TrendingUp } from 'lucide-react';
import { SettingsView } from './config/SettingsView';

function App() {
  const { isDarkMode } = useThemeStore();
  // Estado maestro de navegación: 'market' | 'analytics' | 'safety'
  const [activeTab, setActiveTab] = useState('market'); 
  const [selectedCoin, setSelectedCoin] = useState<any>(null);

  useEffect(() => {
    const root = window.document.documentElement;
    if (isDarkMode) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [isDarkMode]);

  return (
    <DashboardLayout activeTab={activeTab} setActiveTab={setActiveTab}>
      <motion.div 
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="max-w-7xl mx-auto space-y-12 pb-20"
      >
        {/* Renderizado Condicional de Secciones */}
        <AnimatePresence mode="wait">
          
          {/* SECCIÓN: MARKET (DASHBOARD PRINCIPAL) */}
          {activeTab === 'market' && (
            <motion.div 
              key="market"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              className="space-y-8"
            >
              <header className="flex flex-col md:flex-row md:items-end justify-between gap-4">
                <div>
                  <h1 className="text-4xl font-black tracking-tight dark:text-white text-slate-900 uppercase">
                    Shield <span className="text-cyan-500">Analytics</span>
                  </h1>
                  <p className="text-slate-500 dark:text-slate-400 font-medium mt-2">
                    Supervisión de activos en tiempo real con capa de seguridad.
                  </p>
                </div>
                <div className="px-4 py-2 rounded-xl bg-white dark:bg-white/5 border border-slate-200 dark:border-white/10 shadow-sm flex items-center gap-3">
                   <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                   <span className="text-[10px] font-bold uppercase tracking-widest text-slate-500">Node Status: Syncing</span>
                </div>
              </header>

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-2">
                  <MarketTable onCoinSelect={(coin) => setSelectedCoin(coin)} />
                </div>
                <div className="space-y-6">
                  <AIAnalyst selectedCoin={selectedCoin} />
                  <div className="p-6 rounded-3xl border border-slate-200 dark:border-white/5 bg-white dark:bg-white/5">
                    <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-2 italic">Monitoring Asset</h4>
                    {selectedCoin ? (
                      <div className="flex items-center gap-3">
                        <img src={selectedCoin.image} className="w-6 h-6 rounded-full" />
                        <span className="font-bold text-slate-900 dark:text-white uppercase tracking-tighter italic">{selectedCoin.name}</span>
                      </div>
                    ) : (
                      <span className="text-sm text-slate-500 italic">Esperando selección...</span>
                    )}
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {/* SECCIÓN: AI ANALYTICS (DEEP ANALYSIS) */}
          {activeTab === 'analytics' && (
            <motion.div 
              key="analytics"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              className="space-y-8"
            >
              <div className="flex items-center gap-4 mb-8">
                <div className="p-3 rounded-2xl bg-purple-500/20 text-purple-500">
                  <TrendingUp size={32} />
                </div>
                <h2 className="text-3xl font-bold dark:text-white text-slate-900 uppercase italic">Inteligencia Predictiva</h2>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
                 <AIAnalyst selectedCoin={selectedCoin} />
                 <div className="bg-white dark:bg-white/5 border border-slate-200 dark:border-white/5 p-8 rounded-[2rem]">
                    <h3 className="font-bold text-xl mb-4">Métricas de Análisis</h3>
                    <p className="text-slate-500 text-sm italic">
                      Este módulo utiliza el modelo <strong>Gemini 3 Flash</strong> para procesar datos de mercado, 
                      volumen y cambios porcentuales para determinar el riesgo de inversión.
                    </p>
                    <div className="mt-6 p-4 rounded-xl bg-slate-100 dark:bg-black/20 text-xs font-mono text-cyan-500 italic">
                      &gt; PROMPT_ENGINEERING: ACTIVE <br/>
                      &gt; LLM_VERSION: GEMINI-3-FLASH-PREVIEW <br/>
                      &gt; TOKEN_USAGE: OPTIMIZED
                    </div>
                 </div>
              </div>
            </motion.div>
          )}

          {/* SECCIÓN: WALLET SAFETY (CIBERSEGURIDAD) */}
          {activeTab === 'safety' && (
            <motion.div 
              key="safety"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              className="space-y-8"
            >
              <div className="flex items-center gap-4 mb-8">
                <div className="p-3 rounded-2xl bg-cyan-500/20 text-cyan-500">
                  <ShieldCheck size={32} />
                </div>
                <h2 className="text-3xl font-bold dark:text-white text-slate-900 uppercase italic">Auditoría de Seguridad</h2>
              </div>
              <WalletChecker />
            </motion.div>
          )}
          {activeTab === 'settings' && <SettingsView />}.

        </AnimatePresence>
      </motion.div>
    </DashboardLayout>
  );
}

export default App;