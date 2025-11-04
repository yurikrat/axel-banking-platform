import { useState } from "react";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Checkbox } from "@/components/ui/checkbox";
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { Textarea } from "@/components/ui/textarea";
import { CheckCircle2, XCircle, Clock, AlertTriangle, Eye, FileText, Download, MoreVertical, Check, X, RefreshCw, Forward } from "lucide-react";
import { toast } from "sonner";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";

// Regras de alçada
const alcadaRules = [
  { max: 10000, levels: 1, approvers: ["Gestor Marketing"], description: "Até R$10k: 1 aprovação (Gestor Marketing)" },
  { max: 100000, levels: 2, approvers: ["Gestor Marketing", "CFO"], description: "R$10k-R$100k: 2 aprovações (Gestor + CFO)" },
  { max: Infinity, levels: 3, approvers: ["Gestor Marketing", "CFO", "CEO"], description: ">R$100k: 3 aprovações (Gestor + CFO + CEO)" }
];

const getRequiredApprovers = (amount: number) => {
  const rule = alcadaRules.find(r => amount <= r.max);
  return rule || alcadaRules[alcadaRules.length - 1];
};

const mockApprovals = [
  {
    id: "1",
    date: "2024-01-15 14:32",
    requester: "João Silva",
    department: "Marketing",
    accountFrom: "Conta Marketing",
    accountTo: "Fornecedor XYZ Ltda",
    type: "PIX Terceiros",
    amount: 15000,
    justification: "Pagamento de campanha publicitária Q1",
    requiredLevel: "Nível 2",
    slaRemaining: "2h 15min",
    status: "pending",
    policy: "Valor > R$10k fora do horário comercial",
    attachments: 2,
    risk: true,
    approvalHistory: [
      { level: 1, approver: "Carlos Mendes", role: "Gestor Marketing", action: "approved", timestamp: "2024-01-15 14:45", comment: "Campanha aprovada, dentro do orçamento." }
    ],
    currentLevel: 2,
    requiredApprovers: ["Gestor Marketing", "CFO"]
  },
  {
    id: "2",
    date: "2024-01-15 13:15",
    requester: "Maria Santos",
    department: "Operacional",
    accountFrom: "Conta Operacional",
    accountTo: "Conta Principal",
    type: "PIX Interno",
    amount: 5000,
    justification: "Reposição de caixa operacional",
    requiredLevel: "Nível 1",
    slaRemaining: "3h 45min",
    status: "pending",
    policy: "Transferência entre contas",
    attachments: 0,
    risk: false,
    approvalHistory: [],
    currentLevel: 1,
    requiredApprovers: ["Gestor Marketing"]
  },
  {
    id: "3",
    date: "2024-01-15 10:20",
    requester: "Carlos Souza",
    department: "Marketing",
    accountFrom: "Conta Marketing",
    accountTo: "Agência ABC S.A.",
    type: "PIX Terceiros",
    amount: 125000,
    justification: "Pagamento serviços de mídia - campanha nacional",
    requiredLevel: "Nível 3",
    slaRemaining: "Vencido (1h)",
    status: "overdue",
    policy: "Valor > R$100k requer aprovação N3",
    attachments: 3,
    risk: true,
    approvalHistory: [
      { level: 1, approver: "Carlos Mendes", role: "Gestor Marketing", action: "approved", timestamp: "2024-01-15 10:35", comment: "Campanha estratégica aprovada." },
      { level: 2, approver: "Ana Paula", role: "CFO", action: "approved", timestamp: "2024-01-15 11:20", comment: "Orçamento disponível, aprovado." }
    ],
    currentLevel: 3,
    requiredApprovers: ["Gestor Marketing", "CFO", "CEO"]
  },
  {
    id: "4",
    date: "2024-01-15 09:00",
    requester: "Ana Lima",
    department: "Operacional",
    accountFrom: "Conta Principal",
    accountTo: "Fornecedor DEF Ltda",
    type: "Agendamento",
    amount: 8000,
    justification: "Pagamento de fornecedor recorrente",
    requiredLevel: "Nível 1",
    slaRemaining: "Aprovado",
    status: "approved",
    policy: "Agendamento recorrente",
    attachments: 1,
    risk: false,
    approvalHistory: [
      { level: 1, approver: "Carlos Mendes", role: "Gestor Marketing", action: "approved", timestamp: "2024-01-15 09:15", comment: "Fornecedor recorrente, aprovado." }
    ],
    currentLevel: 1,
    requiredApprovers: ["Gestor Marketing"]
  },
  {
    id: "5",
    date: "2024-01-14 16:30",
    requester: "Pedro Costa",
    department: "Marketing",
    accountFrom: "Conta Marketing",
    accountTo: "Consultor GHI",
    type: "PIX Terceiros",
    amount: 12000,
    justification: "Consultoria estratégica",
    requiredLevel: "Nível 2",
    slaRemaining: "Rejeitado",
    status: "rejected",
    policy: "Favorecido não cadastrado",
    attachments: 0,
    risk: true,
    approvalHistory: [
      { level: 1, approver: "Carlos Mendes", role: "Gestor Marketing", action: "rejected", timestamp: "2024-01-14 17:00", comment: "Favorecido não cadastrado. Solicitar cadastro antes de nova tentativa." }
    ],
    currentLevel: 1,
    requiredApprovers: ["Gestor Marketing", "CFO"]
  }
];

export default function Aprovacoes() {
  const [selectedApproval, setSelectedApproval] = useState<typeof mockApprovals[0] | null>(null);
  const [isDetailOpen, setIsDetailOpen] = useState(false);
  const [selectedItems, setSelectedItems] = useState<string[]>([]);
  const [activeTab, setActiveTab] = useState("todas");
  const [decisionComment, setDecisionComment] = useState("");
  const [adjustmentRequest, setAdjustmentRequest] = useState("");
  const [filters, setFilters] = useState({
    period: "hoje",
    account: "all",
    type: "all",
    requester: "all",
    status: "all",
    minValue: "",
    maxValue: "",
    risk: "all"
  });

  // Calculate KPIs
  const approved = mockApprovals.filter(a => a.status === "approved");
  const pending = mockApprovals.filter(a => a.status === "pending" || a.status === "overdue");
  const rejected = mockApprovals.filter(a => a.status === "rejected");

  const approvedTotal = approved.reduce((sum, a) => sum + a.amount, 0);
  const pendingTotal = pending.reduce((sum, a) => sum + a.amount, 0);
  const rejectedTotal = rejected.reduce((sum, a) => sum + a.amount, 0);

  const getStatusBadge = (status: string) => {
    const variants = {
      pending: { variant: "secondary" as const, icon: Clock, text: "Pendente", color: "text-warning" },
      overdue: { variant: "destructive" as const, icon: AlertTriangle, text: "SLA Vencido", color: "text-destructive" },
      approved: { variant: "default" as const, icon: CheckCircle2, text: "Aprovado", color: "text-success" },
      rejected: { variant: "destructive" as const, icon: XCircle, text: "Rejeitado", color: "text-destructive" }
    };
    const config = variants[status as keyof typeof variants];
    const Icon = config.icon;
    return (
      <Badge variant={config.variant} className="gap-1">
        <Icon className="w-3 h-3" />
        {config.text}
      </Badge>
    );
  };

  const handleApprove = (id: string) => {
    if (!decisionComment.trim()) {
      toast.error("Adicione um comentário sobre sua decisão");
      return;
    }
    toast.success("Transação aprovada - avançando para próximo nível");
    setDecisionComment("");
    setIsDetailOpen(false);
  };

  const handleReject = (id: string) => {
    if (!decisionComment.trim()) {
      toast.error("Motivo da rejeição é obrigatório");
      return;
    }
    toast.error("Transação rejeitada");
    setDecisionComment("");
    setIsDetailOpen(false);
  };

  const handleRequestAdjustment = (id: string) => {
    if (!adjustmentRequest.trim()) {
      toast.error("Descreva os ajustes necessários");
      return;
    }
    toast.info("Solicitação devolvida ao solicitante para ajustes");
    setAdjustmentRequest("");
    setIsDetailOpen(false);
  };

  const handleDelegate = (id: string) => {
    toast.info("Solicitação delegada para outro aprovador");
    setIsDetailOpen(false);
  };

  const handleBulkAction = (action: string) => {
    if (selectedItems.length === 0) {
      toast.error("Selecione pelo menos um item");
      return;
    }
    toast.success(`${action} aplicado a ${selectedItems.length} itens`);
    setSelectedItems([]);
  };

  const filterApprovals = (data: typeof mockApprovals) => {
    let filtered = [...data];
    
    if (activeTab === "recebidas") filtered = filtered.filter(a => a.status !== "approved" && a.status !== "rejected");
    if (activeTab === "pendentes") filtered = filtered.filter(a => a.status === "pending" || a.status === "overdue");
    if (activeTab === "aprovadas") filtered = filtered.filter(a => a.status === "approved");
    if (activeTab === "rejeitadas") filtered = filtered.filter(a => a.status === "rejected");

    if (filters.type && filters.type !== "all") filtered = filtered.filter(a => a.type === filters.type);
    if (filters.status && filters.status !== "all") filtered = filtered.filter(a => a.status === filters.status);
    if (filters.risk && filters.risk !== "all") filtered = filtered.filter(a => a.risk === (filters.risk === "true"));

    return filtered;
  };

  const filteredData = filterApprovals(mockApprovals);

  return (
    <DashboardLayout>
      <div className="p-6 lg:p-8 space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-foreground mb-2">Aprovações</h1>
          <p className="text-muted-foreground">Visualize e gerencie movimentações com pendência de aprovação.</p>
        </div>

        {/* Regras de Alçada */}
        <Card className="bg-card border-border">
          <CardHeader>
            <CardTitle className="text-base">Regras de Alçada Multi-Nível</CardTitle>
            <CardDescription>Sistema de autorização por faixas de valor</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {alcadaRules.map((rule, idx) => (
                <div key={idx} className="flex items-start gap-3 p-3 rounded-lg bg-accent border border-border">
                  <div className="flex-shrink-0 w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center">
                    <span className="text-sm font-bold text-primary">{rule.levels}</span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium">{rule.description}</p>
                    <p className="text-xs text-muted-foreground mt-1">
                      Aprovadores: {rule.approvers.join(" → ")}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* KPI Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Card className="bg-card border-border hover:bg-card-hover transition-colors">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Aprovadas</CardTitle>
              <CheckCircle2 className="h-4 w-4 text-success" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-success">
                R$ {approvedTotal.toLocaleString('pt-BR')}
              </div>
              <p className="text-xs text-muted-foreground mt-1">
                {approved.length} transações
              </p>
            </CardContent>
          </Card>

          <Card className="bg-card border-border hover:bg-card-hover transition-colors">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Pendentes</CardTitle>
              <Clock className="h-4 w-4 text-warning" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-warning">
                R$ {pendingTotal.toLocaleString('pt-BR')}
              </div>
              <p className="text-xs text-muted-foreground mt-1">
                {pending.length} aguardando análise
              </p>
            </CardContent>
          </Card>

          <Card className="bg-card border-border hover:bg-card-hover transition-colors">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Rejeitadas</CardTitle>
              <XCircle className="h-4 w-4 text-destructive" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-destructive">
                R$ {rejectedTotal.toLocaleString('pt-BR')}
              </div>
              <p className="text-xs text-muted-foreground mt-1">
                {rejected.length} transações
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Tabs & Filters */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-4">
          <TabsList className="bg-muted">
            <TabsTrigger value="todas">Todas</TabsTrigger>
            <TabsTrigger value="recebidas">Solicitações recebidas</TabsTrigger>
            <TabsTrigger value="pendentes">Pendentes</TabsTrigger>
            <TabsTrigger value="aprovadas">Aprovadas</TabsTrigger>
            <TabsTrigger value="rejeitadas">Rejeitadas</TabsTrigger>
          </TabsList>

          {/* Filters */}
          <Card className="bg-card border-border">
            <CardHeader>
              <CardTitle className="text-base">Filtros</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="period">Período</Label>
                  <Select value={filters.period} onValueChange={(v) => setFilters({...filters, period: v})}>
                    <SelectTrigger id="period">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="hoje">Hoje</SelectItem>
                      <SelectItem value="7dias">Últimos 7 dias</SelectItem>
                      <SelectItem value="30dias">Últimos 30 dias</SelectItem>
                      <SelectItem value="custom">Personalizado</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="type">Tipo de operação</Label>
                  <Select value={filters.type} onValueChange={(v) => setFilters({...filters, type: v})}>
                    <SelectTrigger id="type">
                      <SelectValue placeholder="Todos" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">Todos</SelectItem>
                      <SelectItem value="PIX Interno">PIX Interno</SelectItem>
                      <SelectItem value="PIX Terceiros">PIX Terceiros</SelectItem>
                      <SelectItem value="Agendamento">Agendamento</SelectItem>
                      <SelectItem value="Lote CSV">Lote CSV</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="status">Status</Label>
                  <Select value={filters.status} onValueChange={(v) => setFilters({...filters, status: v})}>
                    <SelectTrigger id="status">
                      <SelectValue placeholder="Todos" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">Todos</SelectItem>
                      <SelectItem value="pending">Pendente</SelectItem>
                      <SelectItem value="overdue">SLA Vencido</SelectItem>
                      <SelectItem value="approved">Aprovado</SelectItem>
                      <SelectItem value="rejected">Rejeitado</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="risk">Risco/Exceções</Label>
                  <Select value={filters.risk} onValueChange={(v) => setFilters({...filters, risk: v})}>
                    <SelectTrigger id="risk">
                      <SelectValue placeholder="Todos" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">Todos</SelectItem>
                      <SelectItem value="true">Com risco</SelectItem>
                      <SelectItem value="false">Sem risco</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="flex gap-2 mt-4">
                <Button variant="outline" size="sm" onClick={() => setFilters({
                  period: "hoje", account: "all", type: "all", requester: "all", status: "all", minValue: "", maxValue: "", risk: "all"
                })}>
                  Limpar filtros
                </Button>
                <Button variant="outline" size="sm" className="ml-auto">
                  <Download className="w-4 h-4 mr-2" />
                  Exportar
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Table Content for all tabs */}
          <TabsContent value={activeTab} className="space-y-4">
            {selectedItems.length > 0 && (
              <Card className="bg-accent border-border">
                <CardContent className="py-4">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">
                      {selectedItems.length} itens selecionados
                    </span>
                    <div className="flex gap-2">
                      <Button variant="default" size="sm" onClick={() => handleBulkAction("Aprovação em lote")}>
                        <Check className="w-4 h-4 mr-2" />
                        Aprovar selecionados
                      </Button>
                      <Button variant="destructive" size="sm" onClick={() => handleBulkAction("Rejeição em lote")}>
                        <X className="w-4 h-4 mr-2" />
                        Rejeitar selecionados
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )}

            <Card className="bg-card border-border">
              <CardContent className="p-0">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead className="w-12">
                        <Checkbox
                          checked={selectedItems.length === filteredData.length && filteredData.length > 0}
                          onCheckedChange={(checked) => {
                            if (checked) {
                              setSelectedItems(filteredData.map(a => a.id));
                            } else {
                              setSelectedItems([]);
                            }
                          }}
                        />
                      </TableHead>
                      <TableHead>Data/Hora</TableHead>
                      <TableHead>Solicitante</TableHead>
                      <TableHead>Origem → Destino</TableHead>
                      <TableHead>Tipo</TableHead>
                      <TableHead className="text-right">Valor</TableHead>
                      <TableHead>Alçada</TableHead>
                      <TableHead>Progresso</TableHead>
                      <TableHead>SLA</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead className="w-12"></TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredData.length === 0 ? (
                      <TableRow>
                        <TableCell colSpan={10} className="text-center py-8 text-muted-foreground">
                          Nenhuma aprovação encontrada com os filtros selecionados.
                        </TableCell>
                      </TableRow>
                    ) : (
                      filteredData.map((approval) => (
                        <TableRow
                          key={approval.id}
                          className="cursor-pointer hover:bg-card-hover"
                          onClick={() => {
                            setSelectedApproval(approval);
                            setIsDetailOpen(true);
                          }}
                        >
                          <TableCell onClick={(e) => e.stopPropagation()}>
                            <Checkbox
                              checked={selectedItems.includes(approval.id)}
                              onCheckedChange={(checked) => {
                                if (checked) {
                                  setSelectedItems([...selectedItems, approval.id]);
                                } else {
                                  setSelectedItems(selectedItems.filter(id => id !== approval.id));
                                }
                              }}
                            />
                          </TableCell>
                          <TableCell className="text-sm">{approval.date}</TableCell>
                          <TableCell>
                            <div>
                              <div className="font-medium">{approval.requester}</div>
                              <div className="text-xs text-muted-foreground">{approval.department}</div>
                            </div>
                          </TableCell>
                          <TableCell>
                            <div className="text-sm">
                              <div className="font-medium">{approval.accountFrom}</div>
                              <div className="text-xs text-muted-foreground">→ {approval.accountTo}</div>
                            </div>
                          </TableCell>
                          <TableCell>
                            <Badge variant="outline">{approval.type}</Badge>
                          </TableCell>
                          <TableCell className="text-right font-medium">
                            R$ {approval.amount.toLocaleString('pt-BR')}
                          </TableCell>
                          <TableCell>
                            <Badge variant="secondary">{approval.requiredLevel}</Badge>
                          </TableCell>
                          <TableCell>
                            <div className="flex items-center gap-1">
                              <span className="text-xs text-muted-foreground">
                                {approval.currentLevel}/{approval.requiredApprovers.length}
                              </span>
                              <div className="flex gap-0.5">
                                {approval.requiredApprovers.map((_, idx) => (
                                  <div
                                    key={idx}
                                    className={`w-2 h-2 rounded-full ${
                                      idx < approval.currentLevel
                                        ? "bg-success"
                                        : idx === approval.currentLevel
                                        ? "bg-warning"
                                        : "bg-muted"
                                    }`}
                                  />
                                ))}
                              </div>
                            </div>
                          </TableCell>
                          <TableCell>
                            <span className={approval.status === "overdue" ? "text-destructive font-medium" : "text-muted-foreground"}>
                              {approval.slaRemaining}
                            </span>
                          </TableCell>
                          <TableCell>
                            <div className="flex items-center gap-2">
                              {getStatusBadge(approval.status)}
                              {approval.risk && <AlertTriangle className="w-4 h-4 text-warning" />}
                            </div>
                          </TableCell>
                          <TableCell onClick={(e) => e.stopPropagation()}>
                            <DropdownMenu>
                              <DropdownMenuTrigger asChild>
                                <Button variant="ghost" size="icon">
                                  <MoreVertical className="w-4 h-4" />
                                </Button>
                              </DropdownMenuTrigger>
                              <DropdownMenuContent align="end">
                                <DropdownMenuItem onClick={() => {
                                  setSelectedApproval(approval);
                                  setIsDetailOpen(true);
                                }}>
                                  <Eye className="w-4 h-4 mr-2" />
                                  Ver detalhes
                                </DropdownMenuItem>
                                {approval.attachments > 0 && (
                                  <DropdownMenuItem>
                                    <FileText className="w-4 h-4 mr-2" />
                                    Ver anexos ({approval.attachments})
                                  </DropdownMenuItem>
                                )}
                              </DropdownMenuContent>
                            </DropdownMenu>
                          </TableCell>
                        </TableRow>
                      ))
                    )}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>

      {/* Detail Sheet */}
      <Sheet open={isDetailOpen} onOpenChange={setIsDetailOpen}>
        <SheetContent className="sm:max-w-2xl overflow-y-auto">
          {selectedApproval && (
            <>
              <SheetHeader>
                <SheetTitle>Detalhes da Aprovação</SheetTitle>
                <SheetDescription>
                  Solicitação #{selectedApproval.id} • {selectedApproval.date}
                </SheetDescription>
              </SheetHeader>

              <div className="space-y-6 mt-6">
                {/* Status & Risk */}
                <div className="flex items-center justify-between">
                  {getStatusBadge(selectedApproval.status)}
                  {selectedApproval.risk && (
                    <Badge variant="destructive" className="gap-1">
                      <AlertTriangle className="w-3 h-3" />
                      Alto Risco
                    </Badge>
                  )}
                </div>

                {/* Resumo da Operação */}
                <Card className="bg-accent border-border">
                  <CardHeader>
                    <CardTitle className="text-base">Resumo da Operação</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <Label className="text-muted-foreground text-xs">Solicitante</Label>
                        <p className="font-medium">{selectedApproval.requester}</p>
                        <p className="text-xs text-muted-foreground">{selectedApproval.department}</p>
                      </div>
                      <div>
                        <Label className="text-muted-foreground text-xs">Tipo</Label>
                        <p className="font-medium">{selectedApproval.type}</p>
                      </div>
                    </div>
                    
                    <div>
                      <Label className="text-muted-foreground text-xs">Contas</Label>
                      <p className="font-medium">{selectedApproval.accountFrom}</p>
                      <p className="text-xs text-muted-foreground">→ {selectedApproval.accountTo}</p>
                    </div>

                    <div>
                      <Label className="text-muted-foreground text-xs">Valor</Label>
                      <p className="text-2xl font-bold text-primary">
                        R$ {selectedApproval.amount.toLocaleString('pt-BR')}
                      </p>
                    </div>

                    <div>
                      <Label className="text-muted-foreground text-xs">Justificativa</Label>
                      <p className="text-sm">{selectedApproval.justification}</p>
                    </div>
                  </CardContent>
                </Card>

                {/* Workflow Multi-Nível */}
                <Card className="bg-card border-primary">
                  <CardHeader>
                    <CardTitle className="text-base">Workflow de Aprovação Multi-Nível</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      {selectedApproval.requiredApprovers.map((approver, idx) => {
                        const isCompleted = idx < selectedApproval.currentLevel;
                        const isCurrent = idx === selectedApproval.currentLevel;
                        const isPending = idx > selectedApproval.currentLevel;

                        return (
                          <div
                            key={idx}
                            className={`flex items-start gap-3 p-3 rounded-lg border ${
                              isCompleted
                                ? "bg-success/10 border-success"
                                : isCurrent
                                ? "bg-warning/10 border-warning"
                                : "bg-muted/30 border-border"
                            }`}
                          >
                            <div
                              className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center font-bold ${
                                isCompleted
                                  ? "bg-success text-white"
                                  : isCurrent
                                  ? "bg-warning text-white"
                                  : "bg-muted text-muted-foreground"
                              }`}
                            >
                              {isCompleted ? <Check className="w-4 h-4" /> : idx + 1}
                            </div>
                            <div className="flex-1">
                              <p className="text-sm font-medium">{approver}</p>
                              <p className="text-xs text-muted-foreground">
                                {isCompleted
                                  ? "Aprovado"
                                  : isCurrent
                                  ? "Aguardando aprovação"
                                  : "Pendente"}
                              </p>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                    <div className="mt-4 p-3 bg-accent rounded-lg">
                      <p className="text-xs text-muted-foreground">
                        <strong>Regra aplicada:</strong> {getRequiredApprovers(selectedApproval.amount).description}
                      </p>
                    </div>
                  </CardContent>
                </Card>

                {/* Política Acionada */}
                <Card className="bg-card border-warning">
                  <CardHeader>
                    <CardTitle className="text-base flex items-center gap-2">
                      <AlertTriangle className="w-4 h-4 text-warning" />
                      Política Acionada
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm">{selectedApproval.policy}</p>
                    <p className="text-xs text-muted-foreground mt-2">
                      Alçada requerida: {selectedApproval.requiredLevel}
                    </p>
                  </CardContent>
                </Card>

                {/* Histórico de Aprovação */}
                {selectedApproval.approvalHistory.length > 0 && (
                  <Card className="bg-card border-border">
                    <CardHeader>
                      <CardTitle className="text-base">Trilha de Auditoria</CardTitle>
                      <CardDescription>Histórico completo de aprovações</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        {selectedApproval.approvalHistory.map((history, idx) => (
                          <div key={idx} className="flex gap-3 pb-4 border-b border-border last:border-0 last:pb-0">
                            <div className="flex-shrink-0">
                              <div
                                className={`w-10 h-10 rounded-full flex items-center justify-center ${
                                  history.action === "approved"
                                    ? "bg-success/20 text-success"
                                    : "bg-destructive/20 text-destructive"
                                }`}
                              >
                                {history.action === "approved" ? (
                                  <CheckCircle2 className="w-5 h-5" />
                                ) : (
                                  <XCircle className="w-5 h-5" />
                                )}
                              </div>
                            </div>
                            <div className="flex-1 min-w-0">
                              <div className="flex items-start justify-between gap-2">
                                <div>
                                  <p className="text-sm font-medium">{history.approver}</p>
                                  <p className="text-xs text-muted-foreground">{history.role}</p>
                                </div>
                                <Badge variant={history.action === "approved" ? "default" : "destructive"}>
                                  Nível {history.level}
                                </Badge>
                              </div>
                              <p className="text-sm mt-2">{history.comment}</p>
                              <p className="text-xs text-muted-foreground mt-1">{history.timestamp}</p>
                            </div>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                )}

                {/* SLA */}
                <div className="grid grid-cols-2 gap-4">
                  <Card className="bg-card border-border">
                    <CardHeader className="pb-3">
                      <CardTitle className="text-sm">SLA Restante</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className={`font-medium ${selectedApproval.status === "overdue" ? "text-destructive" : ""}`}>
                        {selectedApproval.slaRemaining}
                      </p>
                    </CardContent>
                  </Card>

                  {selectedApproval.attachments > 0 && (
                    <Card className="bg-card border-border">
                      <CardHeader className="pb-3">
                        <CardTitle className="text-sm">Anexos</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <Button variant="outline" size="sm" className="w-full">
                          <FileText className="w-4 h-4 mr-2" />
                          Ver {selectedApproval.attachments} anexos
                        </Button>
                      </CardContent>
                    </Card>
                  )}
                </div>

                {/* Actions */}
                {selectedApproval.status === "pending" || selectedApproval.status === "overdue" ? (
                  <div className="space-y-4 pt-4 border-t border-border">
                    <div className="space-y-2">
                      <Label htmlFor="decision-note">
                        Comentário sobre sua decisão <span className="text-destructive">*</span>
                      </Label>
                      <Textarea
                        id="decision-note"
                        placeholder="Adicione um comentário explicando sua decisão (obrigatório)"
                        className="min-h-[80px]"
                        value={decisionComment}
                        onChange={(e) => setDecisionComment(e.target.value)}
                      />
                      <p className="text-xs text-muted-foreground">
                        Este comentário será registrado na trilha de auditoria
                      </p>
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <Button
                        variant="default"
                        className="w-full"
                        onClick={() => handleApprove(selectedApproval.id)}
                      >
                        <Check className="w-4 h-4 mr-2" />
                        Aprovar Nível {selectedApproval.currentLevel}
                      </Button>
                      <Button
                        variant="destructive"
                        className="w-full"
                        onClick={() => handleReject(selectedApproval.id)}
                      >
                        <X className="w-4 h-4 mr-2" />
                        Rejeitar
                      </Button>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="adjustment-request">Pedir ajuste ao solicitante</Label>
                      <Textarea
                        id="adjustment-request"
                        placeholder="Descreva os ajustes necessários..."
                        className="min-h-[60px]"
                        value={adjustmentRequest}
                        onChange={(e) => setAdjustmentRequest(e.target.value)}
                      />
                      <Button
                        variant="outline"
                        className="w-full"
                        onClick={() => handleRequestAdjustment(selectedApproval.id)}
                      >
                        <RefreshCw className="w-4 h-4 mr-2" />
                        Solicitar ajustes
                      </Button>
                    </div>

                    <Button
                      variant="outline"
                      className="w-full"
                      onClick={() => handleDelegate(selectedApproval.id)}
                    >
                      <Forward className="w-4 h-4 mr-2" />
                      Delegar para outro aprovador
                    </Button>

                    <Card className="bg-accent/50 border-border">
                      <CardContent className="py-3">
                        <p className="text-xs text-muted-foreground">
                          <strong>Importante:</strong> Todas as ações são registradas com timestamp, IP e 
                          assinatura digital para auditoria completa. Aprovações podem exigir 2FA.
                        </p>
                      </CardContent>
                    </Card>
                  </div>
                ) : (
                  <Card className="bg-accent border-border">
                    <CardContent className="py-4">
                      <p className="text-sm text-center text-muted-foreground">
                        Esta solicitação já foi {selectedApproval.status === "approved" ? "aprovada" : "rejeitada"}
                      </p>
                    </CardContent>
                  </Card>
                )}
              </div>
            </>
          )}
        </SheetContent>
      </Sheet>
    </DashboardLayout>
  );
}