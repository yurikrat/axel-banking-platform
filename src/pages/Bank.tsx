import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { KPICard } from '@/components/dashboard/KPICard';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import {
  Users,
  CheckCircle,
  ArrowUpRight,
  CreditCard,
  DollarSign,
  TrendingUp,
  Wallet,
  Shield,
} from 'lucide-react';
import {
  LineChart,
  Line,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from 'recharts';

// Mock data
const mockKPIs = {
  activeUsers30d: 45230,
  kycApprovedRate: 94.5,
  pixInVolume: 12500000,
  pixOutVolume: 8900000,
  pixSuccessRate: 98.7,
  cardsSpendTotal: 5600000,
  interchangeRevenue: 125000,
  paymentsRevenue: 89000,
  floatYield: 45000,
  npl90Rate: 2.3,
  newLoans: 1250,
  avgLoanTicket: 8500,
  insurancePremium: 320000,
  insuranceLossRatio: 45.2,
};

const mockTimeSeries = Array.from({ length: 30 }, (_, i) => ({
  date: new Date(Date.now() - (29 - i) * 24 * 60 * 60 * 1000).toISOString(),
  pixIn: Math.random() * 500000 + 300000,
  cardsSpend: Math.random() * 300000 + 150000,
  loans: Math.floor(Math.random() * 50 + 30),
}));

const Bank = () => {
  const formatCurrency = (value: number) =>
    new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(value);

  const formatPercent = (value: number) => `${value.toFixed(1)}%`;

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Bank Dashboard</h1>
          <p className="text-muted-foreground">
            Visão geral das operações bancárias
          </p>
        </div>

        {/* KPIs Grid */}
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          <KPICard
            title="Usuários Ativos 30d"
            value={mockKPIs.activeUsers30d.toLocaleString('pt-BR')}
            icon={Users}
            trend={{ value: 12.5, positive: true }}
          />
          <KPICard
            title="Taxa de Aprovação KYC"
            value={formatPercent(mockKPIs.kycApprovedRate)}
            icon={CheckCircle}
            variant="success"
            trend={{ value: 3.2, positive: true }}
          />
          <KPICard
            title="Volume Pix Total"
            value={formatCurrency(mockKPIs.pixInVolume + mockKPIs.pixOutVolume)}
            subtitle={`Sucesso: ${formatPercent(mockKPIs.pixSuccessRate)}`}
            icon={ArrowUpRight}
            variant="success"
          />
          <KPICard
            title="Gasto em Cartões"
            value={formatCurrency(mockKPIs.cardsSpendTotal)}
            icon={CreditCard}
            trend={{ value: 8.7, positive: true }}
          />
        </div>

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          <KPICard
            title="Receita Interchange"
            value={formatCurrency(mockKPIs.interchangeRevenue)}
            icon={DollarSign}
            variant="success"
          />
          <KPICard
            title="Receita Transacional"
            value={formatCurrency(mockKPIs.paymentsRevenue)}
            icon={DollarSign}
            variant="success"
          />
          <KPICard
            title="Yield do Float"
            value={formatCurrency(mockKPIs.floatYield)}
            icon={Wallet}
            variant="success"
          />
          <KPICard
            title="NPL 90"
            value={formatPercent(mockKPIs.npl90Rate)}
            icon={TrendingUp}
            variant="warning"
          />
        </div>

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          <KPICard
            title="Novos Empréstimos"
            value={mockKPIs.newLoans.toLocaleString('pt-BR')}
            subtitle={`Ticket médio: ${formatCurrency(mockKPIs.avgLoanTicket)}`}
            icon={TrendingUp}
          />
          <KPICard
            title="Prêmio de Seguros"
            value={formatCurrency(mockKPIs.insurancePremium)}
            icon={Shield}
            variant="success"
          />
          <KPICard
            title="Loss Ratio Seguros"
            value={formatPercent(mockKPIs.insuranceLossRatio)}
            icon={Shield}
            variant="success"
          />
        </div>

        {/* Charts */}
        <div className="grid gap-4 lg:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle>Volume por Produto (últimos 30 dias)</CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <AreaChart data={mockTimeSeries}>
                  <CartesianGrid strokeDasharray="3 3" className="stroke-border" />
                  <XAxis
                    dataKey="date"
                    tickFormatter={(value) => new Date(value).toLocaleDateString('pt-BR', { day: '2-digit', month: 'short' })}
                    className="text-xs"
                  />
                  <YAxis className="text-xs" />
                  <Tooltip
                    formatter={(value: number) => formatCurrency(value)}
                    labelFormatter={(label) => new Date(label).toLocaleDateString('pt-BR')}
                  />
                  <Legend />
                  <Area
                    type="monotone"
                    dataKey="pixIn"
                    stackId="1"
                    stroke="hsl(var(--primary))"
                    fill="hsl(var(--primary))"
                    name="Pix In"
                  />
                  <Area
                    type="monotone"
                    dataKey="cardsSpend"
                    stackId="1"
                    stroke="hsl(var(--success))"
                    fill="hsl(var(--success))"
                    name="Cartões"
                  />
                </AreaChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Originação de Crédito (últimos 30 dias)</CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={mockTimeSeries}>
                  <CartesianGrid strokeDasharray="3 3" className="stroke-border" />
                  <XAxis
                    dataKey="date"
                    tickFormatter={(value) => new Date(value).toLocaleDateString('pt-BR', { day: '2-digit', month: 'short' })}
                    className="text-xs"
                  />
                  <YAxis className="text-xs" />
                  <Tooltip
                    labelFormatter={(label) => new Date(label).toLocaleDateString('pt-BR')}
                  />
                  <Legend />
                  <Line
                    type="monotone"
                    dataKey="loans"
                    stroke="hsl(var(--primary))"
                    strokeWidth={2}
                    name="Novos Empréstimos"
                    dot={{ fill: 'hsl(var(--primary))' }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default Bank;
