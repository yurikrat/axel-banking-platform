import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { CalendarIcon, Filter, X } from "lucide-react";
import { useState } from "react";
import { Badge } from "@/components/ui/badge";
import { format } from "date-fns";
import { ptBR } from "date-fns/locale";

const GatewayDocumentos = () => {
  const [activeTab, setActiveTab] = useState("entrada");
  const [searchQuery, setSearchQuery] = useState("");
  
  // A) Por data
  const [dateFilter, setDateFilter] = useState("7dias");
  const [dateFrom, setDateFrom] = useState<Date>();
  const [dateTo, setDateTo] = useState<Date>();
  
  // B) Contas virtuais
  const [accountFilter, setAccountFilter] = useState("todas");
  const [selectedAccounts, setSelectedAccounts] = useState<string[]>([]);
  const [groupByAccount, setGroupByAccount] = useState(false);
  
  // C) Origem
  const [methodFilter, setMethodFilter] = useState("pix");
  const [channelFilter, setChannelFilter] = useState("todos");
  const [selectedProviders, setSelectedProviders] = useState<string[]>([]);
  
  // D) Status
  const [statusFilter, setStatusFilter] = useState("todos");

  const handleApplyFilters = () => {
    console.log("Aplicando filtros...");
  };

  const handleClearFilters = () => {
    setDateFilter("7dias");
    setDateFrom(undefined);
    setDateTo(undefined);
    setAccountFilter("todas");
    setSelectedAccounts([]);
    setGroupByAccount(false);
    setMethodFilter("pix");
    setChannelFilter("todos");
    setSelectedProviders([]);
    setStatusFilter("todos");
    setSearchQuery("");
  };

  const toggleAccount = (account: string) => {
    setSelectedAccounts(prev =>
      prev.includes(account) ? prev.filter(a => a !== account) : [...prev, account]
    );
  };

  const toggleProvider = (provider: string) => {
    setSelectedProviders(prev =>
      prev.includes(provider) ? prev.filter(p => p !== provider) : [...prev, provider]
    );
  };

  const accounts = ["Marketing", "Financeiro", "Operações", "Vendas"];
  const providers = ["Provedor A", "Provedor B", "Provedor C", "Provedor D"];

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Documentos</h1>
          <p className="text-muted-foreground">Visualize e gerencie documentos de transações</p>
        </div>

        {/* Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="entrada">Entrada</TabsTrigger>
            <TabsTrigger value="saida">Saída</TabsTrigger>
            <TabsTrigger value="devolucao">Devolução</TabsTrigger>
            <TabsTrigger value="transferencias">Transferências</TabsTrigger>
          </TabsList>

          {/* Filters Card */}
          <Card className="mt-6">
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="text-lg flex items-center gap-2">
                  <Filter className="h-5 w-5" />
                  Filtros
                </CardTitle>
                <div className="flex gap-2">
                  <Button onClick={handleApplyFilters}>Aplicar Filtro</Button>
                  <Button variant="outline" onClick={handleClearFilters}>
                    <X className="h-4 w-4 mr-2" />
                    Limpar
                  </Button>
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Search */}
              <div>
                <Label>Buscar</Label>
                <Input
                  placeholder="Buscar por ID, E2E, favorecido, valor..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="mt-2"
                />
              </div>

              <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
                {/* A) Por Data */}
                <div className="space-y-3">
                  <Label className="text-base font-semibold">A) Por Data</Label>
                  <Select value={dateFilter} onValueChange={setDateFilter}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="hoje">Dia atual</SelectItem>
                      <SelectItem value="ontem">Ontem</SelectItem>
                      <SelectItem value="3dias">Últimos 3 dias</SelectItem>
                      <SelectItem value="7dias">Última semana (7 dias)</SelectItem>
                      <SelectItem value="30dias">Último mês (30 dias)</SelectItem>
                      <SelectItem value="365dias">Último ano (365 dias)</SelectItem>
                      <SelectItem value="custom">Personalizado</SelectItem>
                    </SelectContent>
                  </Select>

                  {dateFilter === "custom" && (
                    <div className="space-y-2">
                      <Label className="text-sm">De</Label>
                      <Popover>
                        <PopoverTrigger asChild>
                          <Button variant="outline" className="w-full justify-start text-left font-normal">
                            <CalendarIcon className="mr-2 h-4 w-4" />
                            {dateFrom ? format(dateFrom, "dd/MM/yyyy", { locale: ptBR }) : "Selecionar"}
                          </Button>
                        </PopoverTrigger>
                        <PopoverContent className="w-auto p-0">
                          <Calendar
                            mode="single"
                            selected={dateFrom}
                            onSelect={setDateFrom}
                            initialFocus
                          />
                        </PopoverContent>
                      </Popover>

                      <Label className="text-sm">Até</Label>
                      <Popover>
                        <PopoverTrigger asChild>
                          <Button variant="outline" className="w-full justify-start text-left font-normal">
                            <CalendarIcon className="mr-2 h-4 w-4" />
                            {dateTo ? format(dateTo, "dd/MM/yyyy", { locale: ptBR }) : "Selecionar"}
                          </Button>
                        </PopoverTrigger>
                        <PopoverContent className="w-auto p-0">
                          <Calendar
                            mode="single"
                            selected={dateTo}
                            onSelect={setDateTo}
                            initialFocus
                          />
                        </PopoverContent>
                      </Popover>
                    </div>
                  )}
                </div>

                {/* B) Contas Virtuais */}
                <div className="space-y-3">
                  <Label className="text-base font-semibold">B) Contas Virtuais</Label>
                  <Select value={accountFilter} onValueChange={setAccountFilter}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="todas">Todas as contas</SelectItem>
                      <SelectItem value="principal">Conta Principal</SelectItem>
                      <SelectItem value="subcontas">Somente Subcontas</SelectItem>
                      <SelectItem value="selecionar">Selecionar contas</SelectItem>
                    </SelectContent>
                  </Select>

                  {accountFilter === "selecionar" && (
                    <div className="space-y-2 p-3 border rounded-md">
                      {accounts.map((account) => (
                        <div key={account} className="flex items-center space-x-2">
                          <Checkbox
                            id={account}
                            checked={selectedAccounts.includes(account)}
                            onCheckedChange={() => toggleAccount(account)}
                          />
                          <label htmlFor={account} className="text-sm cursor-pointer">
                            {account}
                          </label>
                        </div>
                      ))}
                    </div>
                  )}

                  <div className="flex items-center space-x-2">
                    <Checkbox
                      id="groupByAccount"
                      checked={groupByAccount}
                      onCheckedChange={(checked) => setGroupByAccount(checked as boolean)}
                    />
                    <label htmlFor="groupByAccount" className="text-sm cursor-pointer">
                      Agrupar por conta
                    </label>
                  </div>
                </div>

                {/* C) Origem */}
                <div className="space-y-3">
                  <Label className="text-base font-semibold">C) Origem</Label>
                  
                  <div>
                    <Label className="text-sm">Método</Label>
                    <Select value={methodFilter} onValueChange={setMethodFilter}>
                      <SelectTrigger className="mt-1">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="pix">PIX</SelectItem>
                        <SelectItem value="boleto">Boleto</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <Label className="text-sm">Canal</Label>
                    <Select value={channelFilter} onValueChange={setChannelFilter}>
                      <SelectTrigger className="mt-1">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="todos">Todos</SelectItem>
                        <SelectItem value="app">App do Cliente (B2C)</SelectItem>
                        <SelectItem value="ib">Internet Banking</SelectItem>
                        <SelectItem value="admin">Admin</SelectItem>
                        <SelectItem value="api">API</SelectItem>
                        <SelectItem value="lote">Lote CSV</SelectItem>
                        <SelectItem value="webhook">Webhook</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <Label className="text-sm">Provedor</Label>
                    <div className="mt-2 space-y-2 p-3 border rounded-md max-h-32 overflow-y-auto">
                      {providers.map((provider) => (
                        <div key={provider} className="flex items-center space-x-2">
                          <Checkbox
                            id={provider}
                            checked={selectedProviders.includes(provider)}
                            onCheckedChange={() => toggleProvider(provider)}
                          />
                          <label htmlFor={provider} className="text-sm cursor-pointer">
                            {provider}
                          </label>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* D) Status */}
                <div className="space-y-3">
                  <Label className="text-base font-semibold">D) Status</Label>
                  <Select value={statusFilter} onValueChange={setStatusFilter}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="todos">Todos</SelectItem>
                      <SelectItem value="processando">Em processamento / Pendente</SelectItem>
                      <SelectItem value="confirmado">Confirmado / Compensado</SelectItem>
                      <SelectItem value="agendado">Agendado</SelectItem>
                      <SelectItem value="conciliacao">Em conciliação</SelectItem>
                      <SelectItem value="devolvido">Devolvido / Estornado</SelectItem>
                      <SelectItem value="cancelado">Cancelado / Rejeitado</SelectItem>
                      <SelectItem value="erro">Erro</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              {/* Active Filters Display */}
              {(selectedAccounts.length > 0 || selectedProviders.length > 0) && (
                <div className="pt-4 border-t">
                  <Label className="text-sm font-medium mb-2 block">Filtros Ativos:</Label>
                  <div className="flex flex-wrap gap-2">
                    {selectedAccounts.map((account) => (
                      <Badge key={account} variant="secondary">
                        {account}
                        <X
                          className="ml-1 h-3 w-3 cursor-pointer"
                          onClick={() => toggleAccount(account)}
                        />
                      </Badge>
                    ))}
                    {selectedProviders.map((provider) => (
                      <Badge key={provider} variant="secondary">
                        {provider}
                        <X
                          className="ml-1 h-3 w-3 cursor-pointer"
                          onClick={() => toggleProvider(provider)}
                        />
                      </Badge>
                    ))}
                  </div>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Tab Contents */}
          <TabsContent value="entrada" className="mt-6">
            <Card>
              <CardHeader>
                <CardTitle>Documentos de Entrada</CardTitle>
                <p className="text-sm text-muted-foreground">
                  Período: {dateFilter === "7dias" ? "Últimos 7 dias" : dateFilter}
                </p>
              </CardHeader>
              <CardContent>
                <p className="text-center text-muted-foreground py-8">
                  Nenhum documento de entrada encontrado com os filtros aplicados
                </p>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="saida" className="mt-6">
            <Card>
              <CardHeader>
                <CardTitle>Documentos de Saída</CardTitle>
                <p className="text-sm text-muted-foreground">
                  Período: {dateFilter === "7dias" ? "Últimos 7 dias" : dateFilter}
                </p>
              </CardHeader>
              <CardContent>
                <p className="text-center text-muted-foreground py-8">
                  Nenhum documento de saída encontrado com os filtros aplicados
                </p>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="devolucao" className="mt-6">
            <Card>
              <CardHeader>
                <CardTitle>Documentos de Devolução</CardTitle>
                <p className="text-sm text-muted-foreground">
                  Período: {dateFilter === "7dias" ? "Últimos 7 dias" : dateFilter}
                </p>
              </CardHeader>
              <CardContent>
                <p className="text-center text-muted-foreground py-8">
                  Nenhum documento de devolução encontrado com os filtros aplicados
                </p>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="transferencias" className="mt-6">
            <Card>
              <CardHeader>
                <CardTitle>Documentos de Transferências</CardTitle>
                <p className="text-sm text-muted-foreground">
                  Período: {dateFilter === "7dias" ? "Últimos 7 dias" : dateFilter}
                </p>
              </CardHeader>
              <CardContent>
                <p className="text-center text-muted-foreground py-8">
                  Nenhum documento de transferência encontrado com os filtros aplicados
                </p>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </DashboardLayout>
  );
};

export default GatewayDocumentos;
