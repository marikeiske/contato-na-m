import axios from 'axios';
import { FinancialData, ApiResponse } from '@/types';

const api = axios.create({
  baseURL: 'https://api.hgbrasil.com',
  timeout: 10000,
});

export class ApiService {
  static async getFinancialData(): Promise<FinancialData> {
    try {
      const response = await api.get<ApiResponse<FinancialData>>('/finance');
      return response.data.results;
    } catch (error) {
      console.error('Error fetching financial data:', error);
      // Return mock data if API fails
      return {
        currencies: {
          USD: { name: "Dollar", buy: 5.25, sell: 5.27, variation: 0.5 },
          EUR: { name: "Euro", buy: 5.85, sell: 5.87, variation: -0.2 },
          BTC: { name: "Bitcoin", buy: 250000, sell: 252000, variation: 2.1 }
        },
        stocks: {
          IBOVESPA: { name: "IBOVESPA", location: "São Paulo", points: 125000, variation: 1.2 }
        }
      };
    }
  }

  static async getUsdRate(): Promise<number> {
    try {
      const response = await api.get<ApiResponse<FinancialData>>('/finance');
      return response.data.results.currencies.USD.buy;
    } catch (error) {
      console.error('Error fetching USD rate:', error);
      return 5.25; // Fallback rate
    }
  }
}