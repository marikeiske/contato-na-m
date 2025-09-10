import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { ApiService } from '@/services/api';
import { FinancialData } from '@/types';
import { TrendingUp, TrendingDown, DollarSign, Euro, Bitcoin } from 'lucide-react';

export function FinancialDashboard() {
  const [financialData, setFinancialData] = useState<FinancialData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        const data = await ApiService.getFinancialData();
        setFinancialData(data);
      } catch (error) {
        console.error('Failed to fetch financial data:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
    const interval = setInterval(fetchData, 60000); // Refresh every minute

    return () => clearInterval(interval);
  }, []);

  if (loading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 animate-pulse">
        {[...Array(4)].map((_, i) => (
          <Card key={i} className="glass-card">
            <CardHeader className="pb-2">
              <div className="h-4 bg-muted rounded w-20"></div>
              <div className="h-6 bg-muted rounded w-32"></div>
            </CardHeader>
            <CardContent>
              <div className="h-8 bg-muted rounded w-24"></div>
            </CardContent>
          </Card>
        ))}
      </div>
    );
  }

  if (!financialData) {
    return (
      <Card className="glass-card">
        <CardContent className="text-center py-8">
          <p className="text-muted-foreground">Failed to load financial data</p>
        </CardContent>
      </Card>
    );
  }

  const formatCurrency = (value: number, currency: string = 'BRL') => {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency,
    }).format(value);
  };

  const getVariationIcon = (variation: number) => {
    return variation >= 0 ? (
      <TrendingUp className="h-4 w-4 text-green-500" />
    ) : (
      <TrendingDown className="h-4 w-4 text-red-500" />
    );
  };

  const getVariationColor = (variation: number) => {
    return variation >= 0 ? 'text-green-500' : 'text-red-500';
  };

  return (
    <div className="space-y-6">
      <div className="text-center">
        <h2 className="text-2xl font-bold gradient-accent bg-gradient-to-r from-primary to-purple-400 bg-clip-text text-transparent">
          Financial Dashboard
        </h2>
        <p className="text-muted-foreground">Real-time market data from HG Brasil API</p>
      </div>

      {/* Currencies */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="glass-card transition-smooth hover:shadow-lg">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">USD/BRL</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {formatCurrency(financialData.currencies.USD.buy)}
            </div>
            <div className={`flex items-center text-xs ${getVariationColor(financialData.currencies.USD.variation)}`}>
              {getVariationIcon(financialData.currencies.USD.variation)}
              <span className="ml-1">{financialData.currencies.USD.variation.toFixed(2)}%</span>
            </div>
          </CardContent>
        </Card>

        <Card className="glass-card transition-smooth hover:shadow-lg">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">EUR/BRL</CardTitle>
            <Euro className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {formatCurrency(financialData.currencies.EUR.buy)}
            </div>
            <div className={`flex items-center text-xs ${getVariationColor(financialData.currencies.EUR.variation)}`}>
              {getVariationIcon(financialData.currencies.EUR.variation)}
              <span className="ml-1">{financialData.currencies.EUR.variation.toFixed(2)}%</span>
            </div>
          </CardContent>
        </Card>

        <Card className="glass-card transition-smooth hover:shadow-lg">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Bitcoin</CardTitle>
            <Bitcoin className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {formatCurrency(financialData.currencies.BTC.buy)}
            </div>
            <div className={`flex items-center text-xs ${getVariationColor(financialData.currencies.BTC.variation)}`}>
              {getVariationIcon(financialData.currencies.BTC.variation)}
              <span className="ml-1">{financialData.currencies.BTC.variation.toFixed(2)}%</span>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Stock Market */}
      <Card className="glass-card">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <TrendingUp className="h-5 w-5" />
            Stock Market
          </CardTitle>
          <CardDescription>Brazilian stock market index</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex items-center justify-between">
            <div>
              <div className="text-2xl font-bold">
                {financialData.stocks.IBOVESPA.points.toLocaleString('pt-BR')}
              </div>
              <div className="text-sm text-muted-foreground">
                {financialData.stocks.IBOVESPA.name} - {financialData.stocks.IBOVESPA.location}
              </div>
            </div>
            <div className={`flex items-center text-lg font-semibold ${getVariationColor(financialData.stocks.IBOVESPA.variation)}`}>
              {getVariationIcon(financialData.stocks.IBOVESPA.variation)}
              <span className="ml-1">{financialData.stocks.IBOVESPA.variation.toFixed(2)}%</span>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}