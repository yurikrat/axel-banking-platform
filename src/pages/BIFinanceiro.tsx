import { useState } from "react";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Label } from "@/components/ui/label";
import { 
  BarChart, 
  Bar, 
  LineChart, 
  Line, 
  PieChart, 
  Pie, 
  Cell, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  Legend, 
  ResponsiveContainer,
  Area,
  AreaChart
} from "recharts";
import { 
  TrendingUp, 
  TrendingDown,
  BarChart3, 
  PieChart as PieChartIcon,
  Calendar,
  Download,
  Mail,
  Save,
  Bell,
  AlertTriangle,
  Target,
  Flame,
  Timer,
  Filter
} from "lucide-react";
import { toast } from "@/hooks/use-toast";

// Mock data - Entradas e Saídas
const fluxoCaixaData = [
  { mes: "Ago", entradas: 450000, saidas: 380000, saldo: 70000 },
  { mes: "Set", entradas: 520000, saidas: 420000, saldo: 100000 },
  { mes: "Out", entradas: 480000, saidas: 450000, saldo: 30000 },
  { mes: "Nov", entradas: 550000, saidas: 490000, saldo: 60000 },
  { mes: "Dez", entradas: 620000, saidas: 520000, saldo: 100000 },
  { mes: "Jan", entradas: 580000, saidas: 480000, saldo: 100000 },
];

// Mock data - Por Categoria
const porCategoriaData = [
  { name: "Marketing & Ads", value: 185000, color: "#8B5CF6" },
  { name: "Folha de Pagamento", value: 120000, color: "#3B82F6" },
  { name: "Fornecedores", value: 95000, color: "#10B981" },
  { name: "Tributos", value: 65000, color: "#F59E0B" },
  { name: "Infraestrutura", value: 45000, color: "#EF4444" },
  { name: "Outros", value: 30000, color: "#6B7280" },
];

// Mock data - Budget vs Realizado (Marketing)
const budgetMarketingData = [
  { mes: "Ago", budget: 50000, realizado: 48000 },
  { mes: "Set", budget: 50000, realizado: 52000 },
  { mes: "Out", budget: 50000, realizado: 47000 },
  { mes: "Nov", budget: 50000, realizado: 54000 },
  { mes: "Dez", budget: 60000, realizado: 58000 },
  { mes: "Jan", budget: 60000, realizado: 62000 },
];

// Mock data - Top Fornecedores
const topFornecedoresData = [
  { nome: "Google Ads", valor: 85000 },
  { nome: "Meta Business", valor: 72000 },
  { nome: "Fornecedor ABC", valor: 45000 },
  { nome: "AWS", valor: 38000 },
  { nome: "LinkedIn Ads", valor: 28000 },
];

// Mock data - Heatmap (simulado com barras por dia da semana)
const heatmapData = [
  { dia: "Seg", horaManha: 45, horaTarde: 82, horaNoite: 23 },
  { dia: "Ter", horaManha: 52, horaTarde: 95, horaNoite: 31 },
  { dia: "Qua", horaManha: 48, horaTarde: 88, horaNoite: 28 },
  { dia: "Qui", horaManha: 61, horaTarde: 102, horaNoite: 35 },
  { dia: "Sex", horaManha: 55, horaTarde: 78, horaNoite: 42 },
];

// Mock data - Anomalias
const anomaliasData = [
  {
    id: "1",
    tipo: "Pico de Gasto",
    descricao: "Google Ads: R$ 12.500 em 1 dia (média: R$ 2.800)",
    data: "2025-01-28",
    severidade: "alta",
    conta: "Conta Marketing",
  },
  {
    id: "2",
    tipo: "Horário Incomum",
    descricao: "Transferência de R$ 45.000 às 02:37",
    data: "2025-01-25",
    severidade: "media",
    conta: "Conta Principal",
  },
  {
    id: "3",
    tipo: "Possível Duplicidade",
    descricao: "2 pagamentos idênticos para Fornecedor ABC (R$ 8.500)",
    data: "2025-01-22",
    severidade: "media",
    conta: "Conta Principal",
  },
  {
    id: "4",
    tipo: "Pico de Gasto",
    descricao: "Meta Business: R$ 9.800 em 1 dia (média: R$ 2.400)",
    data: "2025-01-20",
    severidade: "alta",
    conta: "Conta Marketing",
  },
];

const BIFinanceiro = () => {
  const [visaoAtual, setVisaoAtual] = useState("fluxo-caixa");
  const [periodoFiltro, setPeriodoFiltro] = useState("ultimos-6-meses");
  const [contaFiltro, setContaFiltro] = useState("todas");

  const handleSalvarView = () => {
    toast({
      title: "Visão salva",
      description: "Esta configuração foi salva nos seus favoritos",
    });
  };

  const handleAgendarEnvio = () => {
    toast({
      title: "Envio agendado",
      description: "Relatório será enviado semanalmente às segundas 09:00",
    });
  };

  const handleExportar = (formato: string) => {
    toast({
      title: `Exportando ${formato.toUpperCase()}`,
      description: "O download começará em instantes",
    });
  };

  const handleCriarAlerta = () => {
    toast({
      title: "Alerta criado",
      description: "Você será notificado quando Marketing > R$ 3.000/dia",
    });
  };

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-foreground">BI Financeiro</h1>
            <p className="text-muted-foreground mt-2">
              Gestão inteligente e insights em tempo real
            </p>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm" onClick={handleSalvarView}>
              <Save className="w-4 h-4 mr-2" />
              Salvar View
            </Button>
            <Button variant="outline" size="sm" onClick={handleAgendarEnvio}>
              <Mail className="w-4 h-4 mr-2" />
              Agendar Envio
            </Button>
            <Button variant="outline" size="sm" onClick={() => handleExportar("pdf")}>
              <Download className="w-4 h-4 mr-2" />
              Exportar
            </Button>
          </div>
        </div>

        {/* Filtros */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-lg">
              <Filter className="w-5 h-5" />
              Filtros & Visão
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div className="space-y-2">
                <Label>Visão Principal</Label>
                <Select value={visaoAtual} onValueChange={setVisaoAtual}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="fluxo-caixa">Fluxo de Caixa</SelectItem>
                    <SelectItem value="categorias">Por Categoria</SelectItem>
                    <SelectItem value="fornecedores">Por Fornecedor</SelectItem>
                    <SelectItem value="budget">Budget vs. Realizado</SelectItem>
                    <SelectItem value="burn-runway">Burn Rate & Runway</SelectItem>
                    <SelectItem value="anomalias">Anomalias</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label>Período</Label>
                <Select value={periodoFiltro} onValueChange={setPeriodoFiltro}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="hoje">Hoje</SelectItem>
                    <SelectItem value="ultimos-7-dias">Últimos 7 dias</SelectItem>
                    <SelectItem value="ultimos-30-dias">Últimos 30 dias</SelectItem>
                    <SelectItem value="ultimos-3-meses">Últimos 3 meses</SelectItem>
                    <SelectItem value="ultimos-6-meses">Últimos 6 meses</SelectItem>
                    <SelectItem value="ano-atual">Ano atual</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label>Conta</Label>
                <Select value={contaFiltro} onValueChange={setContaFiltro}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="todas">Todas as contas</SelectItem>
                    <SelectItem value="principal">Conta Principal</SelectItem>
                    <SelectItem value="marketing">Conta Marketing</SelectItem>
                    <SelectItem value="folha">Conta Folha</SelectItem>
                    <SelectItem value="tributos">Conta Tributos</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label>Categoria/Tag</Label>
                <Select defaultValue="todas">
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="todas">Todas</SelectItem>
                    <SelectItem value="marketing">Marketing & Ads</SelectItem>
                    <SelectItem value="folha">Folha de Pagamento</SelectItem>
                    <SelectItem value="fornecedores">Fornecedores</SelectItem>
                    <SelectItem value="tributos">Tributos</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* KPIs Rápidos */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                Saldo Total
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">R$ 460.000</div>
              <p className="text-xs text-muted-foreground mt-1">
                <span className="text-green-500 flex items-center gap-1">
                  <TrendingUp className="w-3 h-3" />
                  +12,5% vs mês anterior
                </span>
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                Burn Rate Mensal
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">R$ 480.000</div>
              <p className="text-xs text-muted-foreground mt-1">
                <span className="text-amber-500 flex items-center gap-1">
                  <Flame className="w-3 h-3" />
                  Média últimos 3 meses
                </span>
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                Runway
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">11,5 meses</div>
              <p className="text-xs text-muted-foreground mt-1">
                <span className="text-blue-500 flex items-center gap-1">
                  <Timer className="w-3 h-3" />
                  Com liquidações previstas
                </span>
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                Budget Marketing
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">103,3%</div>
              <p className="text-xs text-muted-foreground mt-1">
                <span className="text-red-500 flex items-center gap-1">
                  <TrendingDown className="w-3 h-3" />
                  R$ 2.000 acima do limite
                </span>
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Dashboards - Tabs */}
        <Tabs value={visaoAtual} onValueChange={setVisaoAtual}>
          <TabsList className="grid w-full grid-cols-6">
            <TabsTrigger value="fluxo-caixa">Fluxo</TabsTrigger>
            <TabsTrigger value="categorias">Categorias</TabsTrigger>
            <TabsTrigger value="fornecedores">Fornecedores</TabsTrigger>
            <TabsTrigger value="budget">Budget</TabsTrigger>
            <TabsTrigger value="burn-runway">Burn/Runway</TabsTrigger>
            <TabsTrigger value="anomalias">Anomalias</TabsTrigger>
          </TabsList>

          {/* Fluxo de Caixa */}
          <TabsContent value="fluxo-caixa" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>Entradas vs. Saídas (Últimos 6 meses)</CardTitle>
                <CardDescription>
                  Evolução do fluxo de caixa com saldo mensal
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={350}>
                  <AreaChart data={fluxoCaixaData}>
                    <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
                    <XAxis dataKey="mes" className="text-xs" />
                    <YAxis className="text-xs" />
                    <Tooltip 
                      contentStyle={{ 
                        backgroundColor: 'hsl(var(--card))', 
                        border: '1px solid hsl(var(--border))',
                        borderRadius: '8px'
                      }}
                    />
                    <Legend />
                    <Area 
                      type="monotone" 
                      dataKey="entradas" 
                      stackId="1"
                      stroke="#10B981" 
                      fill="#10B981" 
                      fillOpacity={0.6}
                      name="Entradas"
                    />
                    <Area 
                      type="monotone" 
                      dataKey="saidas" 
                      stackId="2"
                      stroke="#EF4444" 
                      fill="#EF4444" 
                      fillOpacity={0.6}
                      name="Saídas"
                    />
                    <Line 
                      type="monotone" 
                      dataKey="saldo" 
                      stroke="#3B82F6" 
                      strokeWidth={3}
                      name="Saldo Mensal"
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Distribuição de Transações por Dia da Semana</CardTitle>
                <CardDescription>
                  Volume de transações por período do dia
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={heatmapData}>
                    <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
                    <XAxis dataKey="dia" className="text-xs" />
                    <YAxis className="text-xs" />
                    <Tooltip 
                      contentStyle={{ 
                        backgroundColor: 'hsl(var(--card))', 
                        border: '1px solid hsl(var(--border))',
                        borderRadius: '8px'
                      }}
                    />
                    <Legend />
                    <Bar dataKey="horaManha" fill="#3B82F6" name="Manhã (6h-12h)" />
                    <Bar dataKey="horaTarde" fill="#8B5CF6" name="Tarde (12h-18h)" />
                    <Bar dataKey="horaNoite" fill="#6B7280" name="Noite (18h-24h)" />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Por Categoria */}
          <TabsContent value="categorias" className="space-y-4">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              <Card>
                <CardHeader>
                  <CardTitle>Gastos por Categoria</CardTitle>
                  <CardDescription>
                    Distribuição total: R$ 540.000
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={350}>
                    <PieChart>
                      <Pie
                        data={porCategoriaData}
                        cx="50%"
                        cy="50%"
                        labelLine={false}
                        label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                        outerRadius={120}
                        fill="#8884d8"
                        dataKey="value"
                      >
                        {porCategoriaData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                      </Pie>
                      <Tooltip 
                        contentStyle={{ 
                          backgroundColor: 'hsl(var(--card))', 
                          border: '1px solid hsl(var(--border))',
                          borderRadius: '8px'
                        }}
                      />
                    </PieChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Detalhamento por Categoria</CardTitle>
                  <CardDescription>
                    Valores e percentuais
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {porCategoriaData.map((cat) => (
                      <div key={cat.name} className="space-y-2">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <div 
                              className="w-3 h-3 rounded-full" 
                              style={{ backgroundColor: cat.color }}
                            />
                            <span className="text-sm font-medium">{cat.name}</span>
                          </div>
                          <span className="text-sm font-bold">
                            R$ {cat.value.toLocaleString('pt-BR')}
                          </span>
                        </div>
                        <div className="w-full bg-muted rounded-full h-2">
                          <div
                            className="h-2 rounded-full transition-all"
                            style={{
                              width: `${(cat.value / 540000) * 100}%`,
                              backgroundColor: cat.color,
                            }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Por Fornecedor */}
          <TabsContent value="fornecedores" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>Top 5 Fornecedores</CardTitle>
                <CardDescription>
                  Maiores gastos do período
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={350}>
                  <BarChart data={topFornecedoresData} layout="vertical">
                    <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
                    <XAxis type="number" className="text-xs" />
                    <YAxis dataKey="nome" type="category" width={150} className="text-xs" />
                    <Tooltip 
                      contentStyle={{ 
                        backgroundColor: 'hsl(var(--card))', 
                        border: '1px solid hsl(var(--border))',
                        borderRadius: '8px'
                      }}
                    />
                    <Bar dataKey="valor" fill="#8B5CF6" radius={[0, 8, 8, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Budget vs Realizado */}
          <TabsContent value="budget" className="space-y-4">
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle>Budget vs. Realizado - Marketing</CardTitle>
                    <CardDescription>
                      Acompanhamento mensal do orçamento
                    </CardDescription>
                  </div>
                  <Badge variant="destructive" className="gap-1">
                    <Target className="w-3 h-3" />
                    3,3% acima do budget
                  </Badge>
                </div>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={350}>
                  <BarChart data={budgetMarketingData}>
                    <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
                    <XAxis dataKey="mes" className="text-xs" />
                    <YAxis className="text-xs" />
                    <Tooltip 
                      contentStyle={{ 
                        backgroundColor: 'hsl(var(--card))', 
                        border: '1px solid hsl(var(--border))',
                        borderRadius: '8px'
                      }}
                    />
                    <Legend />
                    <Bar dataKey="budget" fill="#10B981" name="Budget" />
                    <Bar dataKey="realizado" fill="#8B5CF6" name="Realizado" />
                  </BarChart>
                </ResponsiveContainer>

                <div className="mt-6 grid grid-cols-3 gap-4">
                  <div className="p-4 rounded-lg bg-muted/50">
                    <p className="text-sm text-muted-foreground">Budget Total</p>
                    <p className="text-2xl font-bold mt-1">R$ 320.000</p>
                  </div>
                  <div className="p-4 rounded-lg bg-muted/50">
                    <p className="text-sm text-muted-foreground">Realizado</p>
                    <p className="text-2xl font-bold mt-1">R$ 321.000</p>
                  </div>
                  <div className="p-4 rounded-lg bg-muted/50">
                    <p className="text-sm text-muted-foreground">Projeção Final</p>
                    <p className="text-2xl font-bold mt-1 text-amber-500">R$ 640.000</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Burn Rate & Runway */}
          <TabsContent value="burn-runway" className="space-y-4">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Flame className="w-5 h-5 text-amber-500" />
                    Burn Rate
                  </CardTitle>
                  <CardDescription>
                    Taxa de queima mensal
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="text-center p-6">
                    <div className="text-4xl font-bold">R$ 480.000</div>
                    <p className="text-sm text-muted-foreground mt-2">por mês</p>
                  </div>

                  <div className="space-y-3">
                    <div className="flex justify-between">
                      <span className="text-sm text-muted-foreground">Mês atual</span>
                      <span className="text-sm font-semibold">R$ 490.000</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-muted-foreground">Média 3 meses</span>
                      <span className="text-sm font-semibold">R$ 480.000</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-muted-foreground">Média 6 meses</span>
                      <span className="text-sm font-semibold">R$ 455.000</span>
                    </div>
                  </div>

                  <Button 
                    variant="outline" 
                    className="w-full"
                    onClick={handleCriarAlerta}
                  >
                    <Bell className="w-4 h-4 mr-2" />
                    Criar Alerta de Burn
                  </Button>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Timer className="w-5 h-5 text-blue-500" />
                    Runway
                  </CardTitle>
                  <CardDescription>
                    Tempo até esgotamento dos recursos
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="text-center p-6">
                    <div className="text-4xl font-bold">11,5 meses</div>
                    <p className="text-sm text-muted-foreground mt-2">até esgotamento</p>
                  </div>

                  <div className="space-y-3">
                    <div className="flex justify-between">
                      <span className="text-sm text-muted-foreground">Saldo atual</span>
                      <span className="text-sm font-semibold">R$ 5.520.000</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-muted-foreground">Burn mensal</span>
                      <span className="text-sm font-semibold">R$ 480.000</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-muted-foreground">Liquidações previstas</span>
                      <span className="text-sm font-semibold text-green-500">+R$ 850.000</span>
                    </div>
                  </div>

                  <div className="p-3 rounded-lg bg-blue-500/10 border border-blue-500/20">
                    <p className="text-xs text-blue-600 dark:text-blue-400">
                      Com as liquidações D+ previstas, o runway estende-se até dezembro de 2025
                    </p>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Anomalias */}
          <TabsContent value="anomalias" className="space-y-4">
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle className="flex items-center gap-2">
                      <AlertTriangle className="w-5 h-5 text-amber-500" />
                      Anomalias Detectadas
                    </CardTitle>
                    <CardDescription>
                      Eventos fora do padrão que requerem atenção
                    </CardDescription>
                  </div>
                  <Badge variant="secondary">{anomaliasData.length} alertas</Badge>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {anomaliasData.map((anomalia) => (
                    <div
                      key={anomalia.id}
                      className="p-4 rounded-lg border bg-card hover:bg-accent/50 transition-colors"
                    >
                      <div className="flex items-start justify-between gap-4">
                        <div className="flex-1 space-y-1">
                          <div className="flex items-center gap-2">
                            <Badge
                              variant={
                                anomalia.severidade === "alta"
                                  ? "destructive"
                                  : "secondary"
                              }
                            >
                              {anomalia.tipo}
                            </Badge>
                            <span className="text-xs text-muted-foreground">
                              {anomalia.data}
                            </span>
                          </div>
                          <p className="text-sm font-medium">{anomalia.descricao}</p>
                          <p className="text-xs text-muted-foreground">{anomalia.conta}</p>
                        </div>
                        <Button variant="outline" size="sm">
                          Investigar
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-6 p-4 rounded-lg bg-muted/50">
                  <div className="flex items-start gap-3">
                    <Bell className="w-5 h-5 text-primary mt-0.5" />
                    <div className="flex-1">
                      <p className="text-sm font-medium">Configurar Alertas Personalizados</p>
                      <p className="text-xs text-muted-foreground mt-1">
                        Crie alertas automáticos para eventos específicos (ex: Marketing &gt; R$ 3.000/dia)
                      </p>
                      <Button 
                        variant="link" 
                        className="h-auto p-0 mt-2"
                        onClick={handleCriarAlerta}
                      >
                        Criar novo alerta →
                      </Button>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </DashboardLayout>
  );
};

export default BIFinanceiro;
