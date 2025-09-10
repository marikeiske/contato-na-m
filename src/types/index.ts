export interface Contact {
  id: string;
  name: string;
  email: string;
  phone: string;
  company?: string;
  position?: string;
  notes?: string;
  usdValue?: number;
  createdAt: string;
  updatedAt: string;
}

export interface FinancialData {
  currencies: {
    USD: {
      name: string;
      buy: number;
      sell: number;
      variation: number;
    };
    EUR: {
      name: string;
      buy: number;
      sell: number;
      variation: number;
    };
    BTC: {
      name: string;
      buy: number;
      sell: number;
      variation: number;
    };
  };
  stocks: {
    IBOVESPA: {
      name: string;
      location: string;
      points: number;
      variation: number;
    };
  };
}

export interface ApiResponse<T> {
  results: T;
}