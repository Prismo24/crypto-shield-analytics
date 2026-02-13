import { useQuery } from '@tanstack/react-query';
import axiosInstance from '@/api/axiosInstance';

export interface CoinData {
  id: string;
  symbol: string;
  name: string;
  current_price: number;
  price_change_percentage_24h: number;
  image: string;
  market_cap: number;
}

export const useCryptoData = () => {
  return useQuery({
    queryKey: ['marketData'],
    queryFn: async () => {
      const { data } = await axiosInstance.get<CoinData[]>(
        '/coins/markets', {
          params: {
            vs_currency: 'usd',
            order: 'market_cap_desc',
            per_page: 10,
            sparkline: false
          }
        }
      );
      return data;
    },
    refetchInterval: 30000, // Polling cada 30 segundos (Senior Performance)
    staleTime: 15000,       // Los datos se consideran viejos tras 15s
  });
};