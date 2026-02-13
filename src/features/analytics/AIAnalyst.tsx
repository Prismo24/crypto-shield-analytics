import { useState } from 'react';
import { Sparkles, BrainCircuit, Loader2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion'; 
import { getCoinInsight } from '@/services/aiService';

export const AIAnalyst = ({ selectedCoin }: { selectedCoin: any }) => {
  const [insight, setInsight] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const generateAnalysis = async () => {
    if (!selectedCoin) return;
    setLoading(true);
    try {
      const text = await getCoinInsight(
        selectedCoin.name, 
        selectedCoin.current_price, 
        selectedCoin.price_change_percentage_24h
      );
      setInsight(text);
    } catch (error) {
      setInsight("Error al conectar con el núcleo de IA. Revisa tu API Key o versión del modelo.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-6 rounded-[2rem] border border-purple-500/20 bg-purple-500/5 backdrop-blur-xl mt-0 shadow-xl shadow-purple-500/5">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-xl bg-purple-500/20 text-purple-400 shadow-[0_0_15px_rgba(168,85,247,0.2)]">
            <BrainCircuit size={20} />
          </div>
          <div>
            <h3 className="font-bold dark:text-white text-slate-900 text-sm tracking-tight">SHIELD AI Agent</h3>
            <span className="text-[10px] text-purple-400 font-mono uppercase tracking-widest">v3.0-Flash</span>
          </div>
        </div>
        
        <button 
          onClick={generateAnalysis}
          disabled={loading || !selectedCoin}
          className="text-xs font-bold bg-purple-600 hover:bg-purple-500 text-white px-4 py-2 rounded-full transition-all disabled:opacity-50 flex items-center gap-2 shadow-lg shadow-purple-500/20 active:scale-95"
        >
          {loading ? <Loader2 className="animate-spin w-3 h-3" /> : <Sparkles size={14} />}
          {insight ? 'RE-ANALIZAR' : 'ANALIZAR'}
        </button>
      </div>

      <div className="min-h-[120px] relative">
        <AnimatePresence mode="wait">
          {insight ? (
            <motion.div
              key="insight-content"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="text-sm leading-relaxed text-slate-600 dark:text-slate-300"
            >
              {/* Look de reporte oficial con borde lateral */}
              <div className="border-l-2 border-purple-500/50 pl-4 py-1 italic bg-purple-500/5 rounded-r-xl">
                {insight}
              </div>
            </motion.div>
          ) : (
            <motion.div 
              key="placeholder"
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.5 }}
              className="flex flex-col items-center justify-center py-6 text-center"
            >
              <div className="w-12 h-12 mb-3 rounded-full border border-dashed border-purple-500/30 flex items-center justify-center">
                 <Sparkles className="text-purple-500/30" size={20} />
              </div>
              <p className="text-xs text-slate-500">
                {selectedCoin 
                  ? `Listo para analizar ${selectedCoin.name}...` 
                  : "Selecciona un activo de la tabla para iniciar el análisis de seguridad."}
              </p>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Efecto decorativo de escaneo cuando está cargando */}
        {loading && (
          <motion.div 
            className="absolute inset-0 bg-gradient-to-b from-transparent via-purple-500/10 to-transparent h-full w-full"
            animate={{ top: ['-100%', '100%'] }}
            transition={{ repeat: Infinity, duration: 1.5, ease: "linear" }}
          />
        )}
      </div>
    </div>
  );
};