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
    risk: true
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
    risk: false
  },
  {
    id: "3",
    date: "2024-01-15 10:20",
    requester: "Carlos Souza",
    department: "Marketing",
    accountFrom: "Conta Marketing",
    accountTo: "Agência ABC S.A.",
    type: "PIX Terceiros",
    amount: 25000,
    justification: "Pagamento serviços de mídia",
    requiredLevel: "Nível 3",
    slaRemaining: "Vencido (1h)",
    status: "overdue",
    policy: "Valor > R$20k requer aprovação N3",
    attachments: 3,
    risk: true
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
    risk: false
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
    risk: true
  }
];

export default function Aprovacoes() {
  const [selectedApproval, setSelectedApproval] = useState<typeof mockApprovals[0] | null>(null);
  const [isDetailOpen, setIsDetailOpen] = useState(false);
  const [selectedItems, setSelectedItems] = useState<string[]>([]);
  const [activeTab, setActiveTab] = useState("todas");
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
    toast.success("Transação aprovada com sucesso");
    setIsDetailOpen(false);
  };

  const handleReject = (id: string) => {
    toast.error("Transação rejeitada");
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
                  <div className="space-y-3 pt-4 border-t border-border">
                    <div className="space-y-2">
                      <Label htmlFor="decision-note">Justificativa da decisão</Label>
                      <Textarea
                        id="decision-note"
                        placeholder="Adicione um comentário sobre sua decisão (opcional)"
                        className="min-h-[80px]"
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <Button
                        variant="default"
                        className="w-full"
                        onClick={() => handleApprove(selectedApproval.id)}
                      >
                        <Check className="w-4 h-4 mr-2" />
                        Aprovar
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

                    <div className="grid grid-cols-2 gap-3">
                      <Button variant="outline" className="w-full">
                        <RefreshCw className="w-4 h-4 mr-2" />
                        Pedir ajuste
                      </Button>
                      <Button variant="outline" className="w-full">
                        <Forward className="w-4 h-4 mr-2" />
                        Delegar
                      </Button>
                    </div>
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