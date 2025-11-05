import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Eye, EyeOff, Send, Download, CircleDollarSign, Pause, FileText } from "lucide-react";
import { useState } from "react";
import { Badge } from "@/components/ui/badge";

const Gateway = () => {
  const [hideValues, setHideValues] = useState(false);
  const [selectedAccount, setSelectedAccount] = useState("todas");
  const [selectedPeriod, setSelectedPeriod] = useState("hoje");
  const [selectedMethod, setSelectedMethod] = useState("pix");

  const formatValue = (value: string) => hideValues ? "R$ •••" : value;

  // Mock KPIs - same structure for all tabs, data changes based on filter
  const kpis = {
    todos: { tpv: "R$ 1.247.890,50", tarifas: "R$ 12.478,91", transacoes: "8.547", ticketMedio: "R$ 146,00" },
    entrada: { tpv: "R$ 987.450,00", tarifas: "R$ 9.874,50", transacoes: "6.234", ticketMedio: "R$ 158,40" },
    saida: { tpv: "R$ 260.440,50", tarifas: "R$ 2.604,41", transacoes: "2.313", ticketMedio: "R$ 112,60" },
    devolucaoEntrada: { tpv: "R$ 45.230,00", tarifas: "R$ 452,30", transacoes: "189", ticketMedio: "R$ 239,30" },
    devolucaoSaida: { tpv: "R$ 8.340,00", tarifas: "R$ 83,40", transacoes: "67", ticketMedio: "R$ 124,48" },
  };

  const [activeTab, setActiveTab] = useState<keyof typeof kpis>("todos");
  const currentKpis = kpis[activeTab];

  // Mock transactions data
  const mockTransactions = [
    { id: "TX001", data: "2025-01-15 14:32", tipo: "Entrada", metodo: "PIX", valor: "R$ 1.250,00", status: "Confirmado", e2e: "E12345678901234567890123456789012" },
    { id: "TX002", data: "2025-01-15 14:28", tipo: "Saída", metodo: "PIX", valor: "R$ 580,00", status: "Confirmado", e2e: "E98765432109876543210987654321098" },
    { id: "TX003", data: "2025-01-15 14:15", tipo: "Entrada", metodo: "PIX", valor: "R$ 3.400,00", status: "Confirmado", e2e: "E11111111111111111111111111111111" },
    { id: "TX004", data: "2025-01-15 14:02", tipo: "Devolução Entrada", metodo: "PIX", valor: "R$ 250,00", status: "Processando", e2e: "E22222222222222222222222222222222" },
    { id: "TX005", data: "2025-01-15 13:45", tipo: "Saída", metodo: "Boleto", valor: "R$ 1.200,00", status: "Pendente D+1", e2e: "-" },
  ];

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">Gateway</h1>
            <p className="text-muted-foreground">Visão geral de todas as transações</p>
          </div>
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setHideValues(!hideValues)}
            className="h-9 w-9"
          >
            {hideValues ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
          </Button>
        </div>

        {/* Filters */}
        <Card>
          <CardContent className="pt-6">
            <div className="flex flex-wrap gap-4">
              <div className="flex-1 min-w-[200px]">
                <label className="text-sm font-medium mb-2 block">Conta Virtual</label>
                <Select value={selectedAccount} onValueChange={setSelectedAccount}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="todas">Todas as contas</SelectItem>
                    <SelectItem value="principal">Conta Principal</SelectItem>
                    <SelectItem value="marketing">Marketing</SelectItem>
                    <SelectItem value="operacoes">Operações</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="flex-1 min-w-[200px]">
                <label className="text-sm font-medium mb-2 block">Período</label>
                <Select value={selectedPeriod} onValueChange={setSelectedPeriod}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="hoje">Hoje</SelectItem>
                    <SelectItem value="ontem">Ontem</SelectItem>
                    <SelectItem value="7dias">Últimos 7 dias</SelectItem>
                    <SelectItem value="30dias">Últimos 30 dias</SelectItem>
                    <SelectItem value="mes">Este mês</SelectItem>
                    <SelectItem value="custom">Personalizado</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="flex-1 min-w-[200px]">
                <label className="text-sm font-medium mb-2 block">Método</label>
                <Select value={selectedMethod} onValueChange={setSelectedMethod}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="todos">Todos</SelectItem>
                    <SelectItem value="pix">PIX</SelectItem>
                    <SelectItem value="boleto">Boleto</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Tabs */}
        <Tabs value={activeTab} onValueChange={(v) => setActiveTab(v as keyof typeof kpis)} className="space-y-6">
          <TabsList className="grid w-full grid-cols-5">
            <TabsTrigger value="todos">Todos</TabsTrigger>
            <TabsTrigger value="entrada">Entrada</TabsTrigger>
            <TabsTrigger value="saida">Saída</TabsTrigger>
            <TabsTrigger value="devolucaoEntrada">Dev. Entrada</TabsTrigger>
            <TabsTrigger value="devolucaoSaida">Dev. Saída</TabsTrigger>
          </TabsList>

          {/* KPIs - Same for all tabs */}
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">TPV</CardTitle>
                <CircleDollarSign className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{formatValue(currentKpis.tpv)}</div>
                <p className="text-xs text-muted-foreground mt-1">Total processado no período</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Tarifas</CardTitle>
                <FileText className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{formatValue(currentKpis.tarifas)}</div>
                <p className="text-xs text-muted-foreground mt-1">Custo total do período</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium"># Transações</CardTitle>
                <Send className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{currentKpis.transacoes}</div>
                <p className="text-xs text-muted-foreground mt-1">Volume de operações</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Ticket Médio</CardTitle>
                <CircleDollarSign className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{formatValue(currentKpis.ticketMedio)}</div>
                <p className="text-xs text-muted-foreground mt-1">Valor médio por transação</p>
              </CardContent>
            </Card>
          </div>

          {/* Quick Actions */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Ações Rápidas</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-3">
                <Button variant="default">
                  <Send className="mr-2 h-4 w-4" />
                  Enviar
                </Button>
                <Button variant="default">
                  <Download className="mr-2 h-4 w-4" />
                  Receber
                </Button>
                <Button variant="outline">
                  <FileText className="mr-2 h-4 w-4" />
                  Abrir Conciliação
                </Button>
                <Button variant="outline">
                  <Pause className="mr-2 h-4 w-4" />
                  Pausar Provedor
                </Button>
                <Button variant="outline">
                  <Download className="mr-2 h-4 w-4" />
                  Exportar CSV/XLSX
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Tab Contents */}
          <TabsContent value="todos" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>Todas as Transações</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {mockTransactions.map((tx) => (
                    <div key={tx.id} className="flex items-center justify-between p-4 border rounded-lg hover:bg-accent/50 transition-colors">
                      <div className="space-y-1">
                        <div className="flex items-center gap-2">
                          <span className="font-medium">{tx.id}</span>
                          <Badge variant={tx.tipo.includes("Entrada") ? "default" : "secondary"}>
                            {tx.tipo}
                          </Badge>
                          <Badge variant="outline">{tx.metodo}</Badge>
                        </div>
                        <p className="text-sm text-muted-foreground">{tx.data}</p>
                        {tx.e2e !== "-" && (
                          <p className="text-xs text-muted-foreground font-mono">E2E: {tx.e2e.substring(0, 20)}...</p>
                        )}
                      </div>
                      <div className="text-right">
                        <div className="font-semibold text-lg">{formatValue(tx.valor)}</div>
                        <Badge variant={tx.status === "Confirmado" ? "default" : "secondary"} className="mt-1">
                          {tx.status}
                        </Badge>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="entrada" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>Transações de Entrada</CardTitle>
                <p className="text-sm text-muted-foreground">Depósitos e recebimentos confirmados</p>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {mockTransactions.filter(tx => tx.tipo === "Entrada").map((tx) => (
                    <div key={tx.id} className="flex items-center justify-between p-4 border rounded-lg hover:bg-accent/50 transition-colors">
                      <div className="space-y-1">
                        <div className="flex items-center gap-2">
                          <span className="font-medium">{tx.id}</span>
                          <Badge variant="default">{tx.tipo}</Badge>
                          <Badge variant="outline">{tx.metodo}</Badge>
                        </div>
                        <p className="text-sm text-muted-foreground">{tx.data}</p>
                        <p className="text-xs text-muted-foreground font-mono">E2E: {tx.e2e.substring(0, 20)}...</p>
                      </div>
                      <div className="text-right">
                        <div className="font-semibold text-lg text-green-600">{formatValue(tx.valor)}</div>
                        <Badge variant="default" className="mt-1">{tx.status}</Badge>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="saida" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>Transações de Saída</CardTitle>
                <p className="text-sm text-muted-foreground">Payouts e saques confirmados</p>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {mockTransactions.filter(tx => tx.tipo === "Saída").map((tx) => (
                    <div key={tx.id} className="flex items-center justify-between p-4 border rounded-lg hover:bg-accent/50 transition-colors">
                      <div className="space-y-1">
                        <div className="flex items-center gap-2">
                          <span className="font-medium">{tx.id}</span>
                          <Badge variant="secondary">{tx.tipo}</Badge>
                          <Badge variant="outline">{tx.metodo}</Badge>
                        </div>
                        <p className="text-sm text-muted-foreground">{tx.data}</p>
                        {tx.e2e !== "-" && (
                          <p className="text-xs text-muted-foreground font-mono">E2E: {tx.e2e.substring(0, 20)}...</p>
                        )}
                      </div>
                      <div className="text-right">
                        <div className="font-semibold text-lg text-red-600">{formatValue(tx.valor)}</div>
                        <Badge variant="secondary" className="mt-1">{tx.status}</Badge>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="devolucaoEntrada" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>Devoluções de Entrada</CardTitle>
                <p className="text-sm text-muted-foreground">Refundos e devoluções de recebimentos</p>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {mockTransactions.filter(tx => tx.tipo === "Devolução Entrada").map((tx) => (
                    <div key={tx.id} className="flex items-center justify-between p-4 border rounded-lg hover:bg-accent/50 transition-colors">
                      <div className="space-y-1">
                        <div className="flex items-center gap-2">
                          <span className="font-medium">{tx.id}</span>
                          <Badge variant="destructive">{tx.tipo}</Badge>
                          <Badge variant="outline">{tx.metodo}</Badge>
                        </div>
                        <p className="text-sm text-muted-foreground">{tx.data}</p>
                        <p className="text-xs text-muted-foreground font-mono">E2E: {tx.e2e.substring(0, 20)}...</p>
                      </div>
                      <div className="text-right">
                        <div className="font-semibold text-lg text-orange-600">{formatValue(tx.valor)}</div>
                        <Badge variant="secondary" className="mt-1">{tx.status}</Badge>
                      </div>
                    </div>
                  ))}
                </div>
                {mockTransactions.filter(tx => tx.tipo === "Devolução Entrada").length === 0 && (
                  <p className="text-center text-muted-foreground py-8">Nenhuma devolução de entrada no período</p>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="devolucaoSaida" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>Devoluções de Saída</CardTitle>
                <p className="text-sm text-muted-foreground">Estornos de payouts e saques</p>
              </CardHeader>
              <CardContent>
                <p className="text-center text-muted-foreground py-8">Nenhuma devolução de saída no período</p>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </DashboardLayout>
  );
};

export default Gateway;
