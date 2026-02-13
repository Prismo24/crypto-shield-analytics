import { useCryptoData } from '@/hooks/useCryptoData';
import { TrendingUp, TrendingDown, ShieldAlert } from 'lucide-react';
import { cn } from '@/utils/cn';

export const MarketTable = ({ onCoinSelect }: { onCoinSelect: (coin: any) => void }) => {
      const { data: coins, isLoading, isError } = useCryptoData();

  if (isLoading) {
  return (
    <div className="w-full space-y-4">
      {[...Array(5)].map((_, i) => (
        <div key={i} className="h-16 w-full bg-slate-200 dark:bg-white/5 rounded-2xl animate-pulse" />
      ))}
    </div>
  );
}
  if (isError) return <div className="text-red-500 flex items-center gap-2"><ShieldAlert /> API Link Failed</div>;

  return (
    <div className="w-full overflow-x-auto rounded-3xl border border-slate-200 dark:border-white/5 bg-white/50 dark:bg-[#12141a]/50 backdrop-blur-md">
      <table className="w-full text-left border-collapse">
        <thead>
          <tr className="border-b border-slate-200 dark:border-white/5 text-slate-400 text-xs uppercase tracking-wider">
            <th className="px-6 py-4 font-semibold">Asset</th>
            <th className="px-6 py-4 font-semibold text-right">Price</th>
            <th className="px-6 py-4 font-semibold text-right">24h Change</th>
            <th className="px-6 py-4 font-semibold text-right">Market Cap</th>
          </tr>
        </thead>

        <tbody>
          {coins?.map((coin) => (
            <tr 
              key={coin.id} 
              onClick={() => onCoinSelect(coin)} 
              className="group hover:bg-cyan-500/5 dark:hover:bg-cyan-500/10 transition-all cursor-pointer border-b border-slate-100 dark:border-white/[0.02]"
            >
              <td className="px-6 py-4">
                <div className="flex items-center gap-3">
                  <img src={coin.image} alt={coin.name} className="w-8 h-8 rounded-full shadow-lg shadow-cyan-500/10" />
                  <div>
                    <div className="font-bold text-slate-900 dark:text-white uppercase text-sm">{coin.symbol}</div>
                    <div className="text-[10px] text-slate-500 font-medium">{coin.name}</div>
                  </div>
                </div>
              </td>
              <td className="px-6 py-4 text-right font-mono font-bold text-sm">
                ${coin.current_price.toLocaleString()}
              </td>
              <td className={cn(
                "px-6 py-4 text-right text-xs font-bold",
                coin.price_change_percentage_24h > 0 ? "text-green-500" : "text-red-500"
              )}>
                <div className="flex items-center justify-end gap-1">
                  {coin.price_change_percentage_24h > 0 ? <TrendingUp size={12} /> : <TrendingDown size={12} />}
                  {Math.abs(coin.price_change_percentage_24h).toFixed(2)}%
                </div>
              </td>
              <td className="px-6 py-4 text-right text-slate-500 dark:text-slate-400 text-xs font-mono">
                ${(coin.market_cap / 1e9).toFixed(2)}B
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};