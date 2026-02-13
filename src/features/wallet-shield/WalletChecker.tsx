import  { useState } from 'react';
import { ShieldCheck, ShieldAlert, Search, Loader2, Info } from 'lucide-react';
import { cn } from '@/utils/cn';
import { AnimatePresence, motion } from 'framer-motion';

export const WalletChecker = () => {
  const [address, setAddress] = useState('');
  const [isScanning, setIsScanning] = useState(false);
  const [result, setResult] = useState<'safe' | 'danger' | 'invalid' | null>(null);

  const validateAddress = (addr: string) => {
    return /^0x[a-fA-F0-9]{40}$/.test(addr);
  };

  const handleScan = () => {
    if (!address) return;
    
    if (!validateAddress(address)) {
      setResult('invalid');
      return;
    }

    setIsScanning(true);
    setResult(null);

    // Simulación de análisis heurístico (Mock de base de datos de phishing)
    setTimeout(() => {
      // Simulamos que ciertas direcciones son peligrosas para el demo
      const isDangerous = address.toLowerCase().includes('666') || address.toLowerCase().includes('bad');
      setResult(isDangerous ? 'danger' : 'safe');
      setIsScanning(false);
    }, 2500);
  };

  return (
    <section className="mt-12 group">
      <div className="mb-6 flex items-center gap-2">
        <ShieldCheck className="text-cyan-500 w-6 h-6" />
        <h3 className="text-xl font-bold dark:text-white text-slate-900">Wallet Shield Diagnostics</h3>
      </div>

      <div className="relative p-8 rounded-[2rem] border border-slate-200 dark:border-white/5 bg-white dark:bg-[#0d0f14]/80 backdrop-blur-xl shadow-2xl shadow-cyan-500/5 transition-all group-hover:border-cyan-500/30">
        <div className="max-w-3xl">
          <p className="text-slate-500 dark:text-slate-400 mb-6 text-sm leading-relaxed">
            Nuestra IA analiza patrones de transacciones, interacciones con contratos maliciosos y reportes de la comunidad en tiempo real.
          </p>

          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
              <input 
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                placeholder="Paste EVM address (0x...)"
                className="w-full bg-slate-50 dark:bg-black/40 border border-slate-200 dark:border-white/10 rounded-2xl py-4 pl-12 pr-4 focus:outline-none focus:ring-2 focus:ring-cyan-500/40 transition-all font-mono text-sm dark:text-cyan-50"
              />
            </div>
            <button 
              onClick={handleScan}
              disabled={isScanning}
              className="bg-cyan-600 hover:bg-cyan-500 text-white px-8 py-4 rounded-2xl font-bold transition-all disabled:opacity-50 flex items-center justify-center gap-2 shadow-lg shadow-cyan-500/20 active:scale-95"
            >
              {isScanning ? <Loader2 className="animate-spin" /> : 'SCAN ADDRESS'}
            </button>
          </div>

          <AnimatePresence>
            {result && (
              <motion.div 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className={cn(
                  "mt-6 p-5 rounded-2xl border flex items-start gap-4",
                  result === 'safe' && "border-green-500/20 bg-green-500/5 text-green-600 dark:text-green-400",
                  result === 'danger' && "border-red-500/20 bg-red-500/5 text-red-600 dark:text-red-400",
                  result === 'invalid' && "border-yellow-500/20 bg-yellow-500/5 text-yellow-600 dark:text-yellow-400"
                )}
              >
                {result === 'safe' && <ShieldCheck size={24} />}
                {result === 'danger' && <ShieldAlert size={24} />}
                {result === 'invalid' && <Info size={24} />}
                
                <div>
                  <h4 className="font-bold text-sm uppercase tracking-wider">
                    {result === 'safe' && 'Security Clearance Granted'}
                    {result === 'danger' && 'Threat Detected'}
                    {result === 'invalid' && 'Invalid Format'}
                  </h4>
                  <p className="text-xs opacity-80 mt-1">
                    {result === 'safe' && 'No history of malicious interactions found in our decentralized database.'}
                    {result === 'danger' && 'This address has been flagged for phishing and rug-pull associations.'}
                    {result === 'invalid' && 'Please enter a valid 42-character Ethereum address.'}
                  </p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};