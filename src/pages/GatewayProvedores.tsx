import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Checkbox } from "@/components/ui/checkbox";
import { Textarea } from "@/components/ui/textarea";
import { ScrollArea } from "@/components/ui/scroll-area";
import { 
  Search, 
  Eye, 
  EyeOff, 
  Play, 
  Pause, 
  Activity, 
  Clock, 
  TrendingUp, 
  AlertTriangle,
  DollarSign,
  PieChart,
  Settings,
  FileText,
  Plus,
  ChevronRight,
  CheckCircle2,
  XCircle,
  Loader2,
  Upload
} from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

const mockProvidersData = [
  {
    id: 1,
    name: "Provedor A",
    logo: "🏦",
    status: "active",
    uptime24h: "99.9%",
    uptime7d: "99.5%",
    latencyP50: "120ms",
    latencyP95: "350ms",
    conversion: "95.2%",
    errors: "0.1%",
    volume24h: "R$ 1.2M",
    transactions24h: 1250,
    share: "45%",
    costPerTx: "R$ 0.35",
    environment: "production"
  },
  {
    id: 2,
    name: "Provedor B",
    logo: "💳",
    status: "active",
    uptime24h: "98.5%",
    uptime7d: "98.2%",
    latencyP50: "180ms",
    latencyP95: "520ms",
    conversion: "92.8%",
    errors: "0.5%",
    volume24h: "R$ 850K",
    transactions24h: 890,
    share: "35%",
    costPerTx: "R$ 0.42",
    environment: "production"
  },
  {
    id: 3,
    name: "Provedor C",
    logo: "🔷",
    status: "paused",
    uptime24h: "0%",
    uptime7d: "95.1%",
    latencyP50: "-",
    latencyP95: "-",
    conversion: "-",
    errors: "-",
    volume24h: "R$ 0",
    transactions24h: 0,
    share: "0%",
    costPerTx: "R$ 0.38",
    environment: "production"
  },
  {
    id: 4,
    name: "Provedor D (Sandbox)",
    logo: "🧪",
    status: "activating",
    uptime24h: "100%",
    uptime7d: "100%",
    latencyP50: "95ms",
    latencyP95: "210ms",
    conversion: "98.5%",
    errors: "0%",
    volume24h: "R$ 15K",
    transactions24h: 45,
    share: "0%",
    costPerTx: "R$ 0.30",
    environment: "sandbox"
  }
];

const statusConfig = {
  active: { label: "Ativo", variant: "default" as const, icon: CheckCircle2 },
  paused: { label: "Pausado", variant: "secondary" as const, icon: Pause },
  activating: { label: "Em ativação", variant: "outline" as const, icon: Loader2 },
  error: { label: "Erro", variant: "destructive" as const, icon: XCircle }
};

export default function GatewayProvedores() {
  const [hideValues, setHideValues] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedStatus, setSelectedStatus] = useState("all");
  const [selectedEnvironment, setSelectedEnvironment] = useState("all");
  const [selectedPeriod, setSelectedPeriod] = useState("24h");
  
  // Modals
  const [showDetailModal, setShowDetailModal] = useState(false);
  const [showPauseModal, setShowPauseModal] = useState(false);
  const [showWizard, setShowWizard] = useState(false);
  const [selectedProvider, setSelectedProvider] = useState<any>(null);
  
  // Wizard state
  const [wizardStep, setWizardStep] = useState(1);
  const [wizardData, setWizardData] = useState({
    provider: "",
    environment: "sandbox",
    apiKey: "",
    apiSecret: "",
    webhookUrl: "https://api.betfinance.com/webhooks/provider",
    webhookSecret: "",
    testsPassed: false
  });

  const handlePauseProvider = () => {
    toast.success(`Provedor ${selectedProvider?.name} pausado com sucesso`);
    setShowPauseModal(false);
    setSelectedProvider(null);
  };

  const handleReactivateProvider = (provider: any) => {
    toast.success(`Provedor ${provider.name} reativado com sucesso`);
  };

  const handleTestHealth = (provider: any) => {
    toast.info(`Testando health do ${provider.name}...`);
    setTimeout(() => {
      toast.success(`${provider.name}: Health OK - 200ms response`);
    }, 1500);
  };

  const handleWizardNext = () => {
    if (wizardStep < 5) {
      setWizardStep(wizardStep + 1);
    } else {
      toast.success("Provedor cadastrado! Aguardando ativação pela TI.");
      setShowWizard(false);
      setWizardStep(1);
    }
  };

  const filteredProviders = mockProvidersData.filter(provider => {
    const matchesSearch = provider.name.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = selectedStatus === "all" || provider.status === selectedStatus;
    const matchesEnv = selectedEnvironment === "all" || provider.environment === selectedEnvironment;
    return matchesSearch && matchesStatus && matchesEnv;
  });

  const renderValue = (value: string) => hideValues ? "•••" : value;

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Gateway — Provedores</h1>
          <p className="text-muted-foreground">Gestão e monitoramento de provedores de pagamento</p>
        </div>
        {/* Header com filtros */}
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle>Provedores Integrados</CardTitle>
                <CardDescription>Gerencie e monitore seus provedores de pagamento</CardDescription>
              </div>
              <div className="flex items-center gap-2">
                <Button
                  variant="outline"
                  size="icon"
                  onClick={() => setHideValues(!hideValues)}
                  title={hideValues ? "Mostrar valores" : "Ocultar valores"}
                >
                  {hideValues ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </Button>
                <Button onClick={() => setShowWizard(true)}>
                  <Plus className="h-4 w-4 mr-2" />
                  Cadastrar Provedor
                </Button>
              </div>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
              <div className="md:col-span-2">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input
                    placeholder="Buscar provedor..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-10"
                  />
                </div>
              </div>
              
              <Select value={selectedStatus} onValueChange={setSelectedStatus}>
                <SelectTrigger>
                  <SelectValue placeholder="Status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Todos os status</SelectItem>
                  <SelectItem value="active">Ativo</SelectItem>
                  <SelectItem value="paused">Pausado</SelectItem>
                  <SelectItem value="activating">Em ativação</SelectItem>
                  <SelectItem value="error">Erro</SelectItem>
                </SelectContent>
              </Select>

              <Select value={selectedEnvironment} onValueChange={setSelectedEnvironment}>
                <SelectTrigger>
                  <SelectValue placeholder="Ambiente" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Todos ambientes</SelectItem>
                  <SelectItem value="production">Produção</SelectItem>
                  <SelectItem value="sandbox">Sandbox</SelectItem>
                </SelectContent>
              </Select>

              <Select value={selectedPeriod} onValueChange={setSelectedPeriod}>
                <SelectTrigger>
                  <SelectValue placeholder="Período" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="24h">24 horas</SelectItem>
                  <SelectItem value="7d">7 dias</SelectItem>
                  <SelectItem value="30d">30 dias</SelectItem>
                  <SelectItem value="custom">Personalizado</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </CardContent>
        </Card>

        {/* Tabela de provedores */}
        <Card>
          <CardContent className="p-0">
            <ScrollArea className="h-[600px]">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Provedor</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Uptime (24h/7d)</TableHead>
                    <TableHead>Latência (p50/p95)</TableHead>
                    <TableHead>Conversão</TableHead>
                    <TableHead>Erros</TableHead>
                    <TableHead>Volume 24h</TableHead>
                    <TableHead>Share</TableHead>
                    <TableHead>Custo/tx</TableHead>
                    <TableHead className="text-right">Ações</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredProviders.map((provider) => {
                    const StatusIcon = statusConfig[provider.status as keyof typeof statusConfig].icon;
                    return (
                      <TableRow key={provider.id}>
                        <TableCell>
                          <div className="flex items-center gap-2">
                            <span className="text-2xl">{provider.logo}</span>
                            <div>
                              <div className="font-medium">{provider.name}</div>
                              <div className="text-xs text-muted-foreground capitalize">{provider.environment}</div>
                            </div>
                          </div>
                        </TableCell>
                        <TableCell>
                          <Badge variant={statusConfig[provider.status as keyof typeof statusConfig].variant}>
                            <StatusIcon className="h-3 w-3 mr-1" />
                            {statusConfig[provider.status as keyof typeof statusConfig].label}
                          </Badge>
                        </TableCell>
                        <TableCell>
                          <div className="text-sm">{provider.uptime24h}</div>
                          <div className="text-xs text-muted-foreground">{provider.uptime7d}</div>
                        </TableCell>
                        <TableCell>
                          <div className="text-sm">{provider.latencyP50}</div>
                          <div className="text-xs text-muted-foreground">{provider.latencyP95}</div>
                        </TableCell>
                        <TableCell>{provider.conversion}</TableCell>
                        <TableCell>{provider.errors}</TableCell>
                        <TableCell>
                          <div className="text-sm font-medium">{renderValue(provider.volume24h)}</div>
                          <div className="text-xs text-muted-foreground">{renderValue(`${provider.transactions24h} tx`)}</div>
                        </TableCell>
                        <TableCell>{provider.share}</TableCell>
                        <TableCell>{renderValue(provider.costPerTx)}</TableCell>
                        <TableCell>
                          <div className="flex items-center justify-end gap-1">
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => {
                                setSelectedProvider(provider);
                                setShowDetailModal(true);
                              }}
                            >
                              <Settings className="h-4 w-4" />
                            </Button>
                            {provider.status === "active" ? (
                              <Button
                                variant="ghost"
                                size="sm"
                                onClick={() => {
                                  setSelectedProvider(provider);
                                  setShowPauseModal(true);
                                }}
                              >
                                <Pause className="h-4 w-4" />
                              </Button>
                            ) : provider.status === "paused" ? (
                              <Button
                                variant="ghost"
                                size="sm"
                                onClick={() => handleReactivateProvider(provider)}
                              >
                                <Play className="h-4 w-4" />
                              </Button>
                            ) : null}
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => handleTestHealth(provider)}
                            >
                              <Activity className="h-4 w-4" />
                            </Button>
                            <Button variant="ghost" size="sm">
                              <FileText className="h-4 w-4" />
                            </Button>
                          </div>
                        </TableCell>
                      </TableRow>
                    );
                  })}
                </TableBody>
              </Table>
            </ScrollArea>
          </CardContent>
        </Card>

        {/* Modal de Detalhe do Provedor */}
        <Dialog open={showDetailModal} onOpenChange={setShowDetailModal}>
          <DialogContent className="max-w-4xl max-h-[80vh]">
            <DialogHeader>
              <DialogTitle className="flex items-center gap-2">
                <span className="text-2xl">{selectedProvider?.logo}</span>
                {selectedProvider?.name}
              </DialogTitle>
              <DialogDescription>
                Gestão e monitoramento detalhado
              </DialogDescription>
            </DialogHeader>
            
            <ScrollArea className="h-[500px] pr-4">
              <Tabs defaultValue="performance" className="w-full">
                <TabsList className="grid w-full grid-cols-4">
                  <TabsTrigger value="performance">Performance</TabsTrigger>
                  <TabsTrigger value="connectivity">Conectividade</TabsTrigger>
                  <TabsTrigger value="financial">Financeiro</TabsTrigger>
                  <TabsTrigger value="incidents">Incidentes</TabsTrigger>
                </TabsList>

                <TabsContent value="performance" className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <Card>
                      <CardHeader>
                        <CardTitle className="text-sm flex items-center gap-2">
                          <Clock className="h-4 w-4" />
                          Latência
                        </CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-2">
                          <div className="flex justify-between">
                            <span className="text-sm text-muted-foreground">p50:</span>
                            <span className="font-medium">{selectedProvider?.latencyP50}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-sm text-muted-foreground">p95:</span>
                            <span className="font-medium">{selectedProvider?.latencyP95}</span>
                          </div>
                        </div>
                      </CardContent>
                    </Card>

                    <Card>
                      <CardHeader>
                        <CardTitle className="text-sm flex items-center gap-2">
                          <TrendingUp className="h-4 w-4" />
                          Conversão
                        </CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="text-2xl font-bold">{selectedProvider?.conversion}</div>
                        <p className="text-xs text-muted-foreground">Taxa de aprovação</p>
                      </CardContent>
                    </Card>
                  </div>
                </TabsContent>

                <TabsContent value="connectivity" className="space-y-4">
                  <div className="space-y-4">
                    <div>
                      <Label>Webhook Endpoint</Label>
                      <Input value="https://api.betfinance.com/webhooks/provider" readOnly />
                    </div>
                    <div>
                      <Label>Webhook Secret</Label>
                      <Input type="password" value="sk_live_xxxxxxxxxx" readOnly />
                    </div>
                    <Button variant="outline" size="sm">
                      Testar Webhook
                    </Button>
                  </div>
                </TabsContent>

                <TabsContent value="financial" className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label>Custo por transação</Label>
                      <div className="text-2xl font-bold mt-2">{renderValue(selectedProvider?.costPerTx)}</div>
                    </div>
                    <div>
                      <Label>D+ acordado</Label>
                      <div className="text-2xl font-bold mt-2">D+1</div>
                    </div>
                  </div>
                </TabsContent>

                <TabsContent value="incidents" className="space-y-4">
                  <p className="text-sm text-muted-foreground">Nenhum incidente registrado nos últimos 30 dias</p>
                </TabsContent>
              </Tabs>
            </ScrollArea>
          </DialogContent>
        </Dialog>

        {/* Modal de Pausar Provedor */}
        <Dialog open={showPauseModal} onOpenChange={setShowPauseModal}>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Pausar Provedor</DialogTitle>
              <DialogDescription>
                Informe o motivo e duração da pausa para {selectedProvider?.name}
              </DialogDescription>
            </DialogHeader>
            
            <div className="space-y-4 py-4">
              <div className="space-y-2">
                <Label>Motivo</Label>
                <Select>
                  <SelectTrigger>
                    <SelectValue placeholder="Selecione o motivo" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="maintenance">Manutenção programada</SelectItem>
                    <SelectItem value="performance">Problemas de performance</SelectItem>
                    <SelectItem value="cost">Otimização de custos</SelectItem>
                    <SelectItem value="other">Outro</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label>Duração</Label>
                <Select defaultValue="indefinite">
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="1h">1 hora</SelectItem>
                    <SelectItem value="6h">6 horas</SelectItem>
                    <SelectItem value="24h">24 horas</SelectItem>
                    <SelectItem value="indefinite">Indefinido</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label>Observações (opcional)</Label>
                <Textarea placeholder="Detalhes adicionais..." />
              </div>
            </div>

            <DialogFooter>
              <Button variant="outline" onClick={() => setShowPauseModal(false)}>
                Cancelar
              </Button>
              <Button onClick={handlePauseProvider}>
                Confirmar Pausa
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>

        {/* Wizard de Cadastro */}
        <Dialog open={showWizard} onOpenChange={setShowWizard}>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>Cadastrar Novo Provedor</DialogTitle>
              <DialogDescription>
                Passo {wizardStep} de 5
              </DialogDescription>
            </DialogHeader>

            <div className="py-4">
              {/* Step 1 - Seleção */}
              {wizardStep === 1 && (
                <div className="space-y-4">
                  <div className="space-y-2">
                    <Label>Selecione o Provedor</Label>
                    <Select value={wizardData.provider} onValueChange={(v) => setWizardData({...wizardData, provider: v})}>
                      <SelectTrigger>
                        <SelectValue placeholder="Escolha um provedor" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="provider-e">Provedor E (PIX)</SelectItem>
                        <SelectItem value="provider-f">Provedor F (PIX + Boleto)</SelectItem>
                        <SelectItem value="provider-g">Provedor G (PIX)</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label>Ambiente Inicial</Label>
                    <Select value={wizardData.environment} onValueChange={(v) => setWizardData({...wizardData, environment: v})}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="sandbox">Sandbox (obrigatório)</SelectItem>
                        <SelectItem value="production" disabled>Produção (após sandbox)</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <Card>
                    <CardHeader>
                      <CardTitle className="text-sm">Checklist de Pré-requisitos</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-2">
                      <div className="flex items-center gap-2">
                        <Checkbox id="contract" />
                        <Label htmlFor="contract" className="text-sm font-normal">Contrato assinado com o provedor</Label>
                      </div>
                      <div className="flex items-center gap-2">
                        <Checkbox id="kyc" />
                        <Label htmlFor="kyc" className="text-sm font-normal">KYC aprovado</Label>
                      </div>
                      <div className="flex items-center gap-2">
                        <Checkbox id="keys" />
                        <Label htmlFor="keys" className="text-sm font-normal">Chaves de API disponíveis</Label>
                      </div>
                      <div className="flex items-center gap-2">
                        <Checkbox id="ips" />
                        <Label htmlFor="ips" className="text-sm font-normal">IPs autorizados configurados</Label>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              )}

              {/* Step 2 - Credenciais */}
              {wizardStep === 2 && (
                <div className="space-y-4">
                  <div className="space-y-2">
                    <Label>API Key</Label>
                    <Input
                      type="password"
                      placeholder="sk_sandbox_..."
                      value={wizardData.apiKey}
                      onChange={(e) => setWizardData({...wizardData, apiKey: e.target.value})}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label>API Secret</Label>
                    <Input
                      type="password"
                      placeholder="***************"
                      value={wizardData.apiSecret}
                      onChange={(e) => setWizardData({...wizardData, apiSecret: e.target.value})}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label>Webhook URL</Label>
                    <Input
                      value={wizardData.webhookUrl}
                      onChange={(e) => setWizardData({...wizardData, webhookUrl: e.target.value})}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label>Webhook Secret</Label>
                    <div className="flex gap-2">
                      <Input
                        type="password"
                        placeholder="Gerar automaticamente"
                        value={wizardData.webhookSecret}
                        onChange={(e) => setWizardData({...wizardData, webhookSecret: e.target.value})}
                      />
                      <Button
                        variant="outline"
                        onClick={() => setWizardData({...wizardData, webhookSecret: `whsec_${Math.random().toString(36).slice(2)}`})}
                      >
                        Gerar
                      </Button>
                    </div>
                  </div>
                </div>
              )}

              {/* Step 3 - Mapeamentos */}
              {wizardStep === 3 && (
                <div className="space-y-4">
                  <Card>
                    <CardHeader>
                      <CardTitle className="text-sm">Mapeamento de Status</CardTitle>
                      <CardDescription>Configure como os status do provedor serão interpretados</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-2">
                      <div className="grid grid-cols-2 gap-2 text-sm">
                        <div className="font-medium">Status Provedor</div>
                        <div className="font-medium">Status Sistema</div>
                        <div>created</div>
                        <div>pending</div>
                        <div>paid</div>
                        <div>confirmed</div>
                        <div>refunded</div>
                        <div>refunded</div>
                        <div>failed</div>
                        <div>error</div>
                      </div>
                    </CardContent>
                  </Card>

                  <div className="space-y-2">
                    <Label>Moeda</Label>
                    <Select defaultValue="BRL">
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="BRL">BRL - Real Brasileiro</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              )}

              {/* Step 4 - Testes */}
              {wizardStep === 4 && (
                <div className="space-y-4">
                  <Card>
                    <CardHeader>
                      <CardTitle className="text-sm">Testes de Sandbox</CardTitle>
                      <CardDescription>Execute os casos de teste obrigatórios</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-3">
                      <div className="flex items-center justify-between">
                        <span className="text-sm">Pagamento bem-sucedido</span>
                        <Badge variant="outline">
                          <CheckCircle2 className="h-3 w-3 mr-1 text-green-500" />
                          Pass
                        </Badge>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-sm">Pagamento expirado</span>
                        <Badge variant="outline">
                          <CheckCircle2 className="h-3 w-3 mr-1 text-green-500" />
                          Pass
                        </Badge>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-sm">Webhook reentrega</span>
                        <Badge variant="outline">
                          <CheckCircle2 className="h-3 w-3 mr-1 text-green-500" />
                          Pass
                        </Badge>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-sm">Devolução</span>
                        <Badge variant="outline">
                          <CheckCircle2 className="h-3 w-3 mr-1 text-green-500" />
                          Pass
                        </Badge>
                      </div>
                    </CardContent>
                  </Card>
                  <Button
                    variant="outline"
                    className="w-full"
                    onClick={() => {
                      toast.info("Executando testes...");
                      setTimeout(() => {
                        setWizardData({...wizardData, testsPassed: true});
                        toast.success("Todos os testes passaram!");
                      }, 2000);
                    }}
                  >
                    <Activity className="h-4 w-4 mr-2" />
                    Executar Testes
                  </Button>
                </div>
              )}

              {/* Step 5 - Documentos & Revisão */}
              {wizardStep === 5 && (
                <div className="space-y-4">
                  <div className="space-y-2">
                    <Label>Documentos</Label>
                    <div className="border-2 border-dashed rounded-lg p-6 text-center">
                      <Upload className="h-8 w-8 mx-auto mb-2 text-muted-foreground" />
                      <p className="text-sm text-muted-foreground">
                        Arraste arquivos ou clique para fazer upload
                      </p>
                      <p className="text-xs text-muted-foreground mt-1">
                        Contrato, documentação técnica, contatos NOC
                      </p>
                    </div>
                  </div>

                  <Card>
                    <CardHeader>
                      <CardTitle className="text-sm">Revisão</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Provedor:</span>
                        <span className="font-medium">{wizardData.provider || "Não selecionado"}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Ambiente:</span>
                        <span className="font-medium capitalize">{wizardData.environment}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Testes:</span>
                        <Badge variant={wizardData.testsPassed ? "default" : "secondary"}>
                          {wizardData.testsPassed ? "Aprovado" : "Pendente"}
                        </Badge>
                      </div>
                    </CardContent>
                  </Card>

                  <div className="bg-muted p-4 rounded-lg text-sm">
                    <p className="font-medium mb-1">Próximos passos:</p>
                    <ul className="list-disc list-inside space-y-1 text-muted-foreground">
                      <li>Sua solicitação será enviada para TI</li>
                      <li>Aguarde aprovação e ativação (1-2 dias úteis)</li>
                      <li>Você receberá notificação por e-mail</li>
                    </ul>
                  </div>
                </div>
              )}
            </div>

            <DialogFooter>
              {wizardStep > 1 && (
                <Button variant="outline" onClick={() => setWizardStep(wizardStep - 1)}>
                  Voltar
                </Button>
              )}
              <Button onClick={handleWizardNext}>
                {wizardStep === 5 ? "Enviar para TI" : "Próximo"}
                <ChevronRight className="h-4 w-4 ml-1" />
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>
    </DashboardLayout>
  );
}
