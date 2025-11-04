import { useState } from "react";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { Badge } from "@/components/ui/badge";
import { Textarea } from "@/components/ui/textarea";
import { AlertCircle, FileText, Filter, Plus, Search, Download, Reply, CheckCircle, XCircle, UserPlus, Clock } from "lucide-react";
import { Alert, AlertDescription } from "@/components/ui/alert";

interface Dispute {
  id: string;
  opening: string;
  reference: string;
  accountOrigin: string;
  accountDestination: string;
  counterparty: string;
  reason: string;
  value: number;
  slaRemaining: string;
  status: "em_analise" | "aguardando_contraparte" | "aguardando_cliente" | "acatada" | "negada" | "cancelada" | "expirada" | "erro";
  type: "received" | "sent";
  description?: string;
  evidence?: string[];
  timeline?: Array<{ date: string; action: string; user: string }>;
}

const mockDisputes: Dispute[] = [
  {
    id: "1",
    opening: "2024-11-04 09:15",
    reference: "E2E123456789",
    accountOrigin: "Principal",
    accountDestination: "Conta Externa",
    counterparty: "Banco ABC",
    reason: "Valor incorreto",
    value: 5000,
    slaRemaining: "23h 45m",
    status: "em_analise",
    type: "received",
    description: "Cliente alega que valor cobrado foi superior ao acordado",
    evidence: ["comprovante.pdf", "contrato.pdf"],
    timeline: [
      { date: "2024-11-04 09:15", action: "Contestação recebida", user: "Sistema" },
      { date: "2024-11-04 09:20", action: "Em análise", user: "Admin User" }
    ]
  },
  {
    id: "2",
    opening: "2024-11-03 14:30",
    reference: "E2E987654321",
    accountOrigin: "Marketing",
    accountDestination: "Fornecedor XYZ",
    counterparty: "Banco XYZ",
    reason: "Serviço não entregue",
    value: 15000,
    slaRemaining: "4h 12m",
    status: "aguardando_contraparte",
    type: "sent",
    description: "Serviço de publicidade não foi entregue conforme contratado",
    evidence: ["nota_fiscal.pdf", "emails.pdf"],
    timeline: [
      { date: "2024-11-03 14:30", action: "Contestação enviada", user: "Admin User" },
      { date: "2024-11-03 15:00", action: "Aguardando contraparte", user: "Sistema" }
    ]
  },
  {
    id: "3",
    opening: "2024-11-02 11:20",
    reference: "E2E456789123",
    accountOrigin: "Principal",
    accountDestination: "Conta Externa",
    counterparty: "Banco DEF",
    reason: "Pagamento duplicado",
    value: 3500,
    slaRemaining: "Expirado",
    status: "expirada",
    type: "received",
  },
  {
    id: "4",
    opening: "2024-11-01 16:45",
    reference: "E2E789123456",
    accountOrigin: "Marketing",
    accountDestination: "Fornecedor ABC",
    counterparty: "Banco GHI",
    reason: "Suspeita de fraude",
    value: 25000,
    slaRemaining: "Concluído",
    status: "acatada",
    type: "sent",
  }
];

const statusLabels = {
  em_analise: "Em análise",
  aguardando_contraparte: "Aguardando contraparte",
  aguardando_cliente: "Aguardando cliente",
  acatada: "Acatada",
  negada: "Negada",
  cancelada: "Cancelada",
  expirada: "Expirada SLA",
  erro: "Erro"
};

const statusColors = {
  em_analise: "default",
  aguardando_contraparte: "secondary",
  aguardando_cliente: "secondary",
  acatada: "default",
  negada: "destructive",
  cancelada: "secondary",
  expirada: "destructive",
  erro: "destructive"
};

const reasonLabels = {
  "valor_incorreto": "Valor incorreto",
  "destinatario_incorreto": "Destinatário incorreto",
  "pagamento_duplicado": "Pagamento duplicado",
  "suspeita_fraude": "Suspeita de fraude",
  "servico_nao_entregue": "Serviço não entregue",
  "outros": "Outros"
};

const Compliance = () => {
  const [activeTab, setActiveTab] = useState<"received" | "sent">("received");
  const [showFilters, setShowFilters] = useState(false);
  const [selectedDispute, setSelectedDispute] = useState<Dispute | null>(null);
  const [showNewDisputeFlow, setShowNewDisputeFlow] = useState(false);

  const filteredDisputes = mockDisputes.filter(d => d.type === activeTab);

  const receivedStats = {
    open: mockDisputes.filter(d => d.type === "received" && d.status === "em_analise").length,
    inSla: mockDisputes.filter(d => d.type === "received" && d.slaRemaining !== "Expirado" && d.status !== "acatada" && d.status !== "negada").length,
    expiring24h: mockDisputes.filter(d => d.type === "received" && d.slaRemaining.includes("h") && parseInt(d.slaRemaining) < 24).length,
    accepted: mockDisputes.filter(d => d.type === "received" && d.status === "acatada").length,
    denied: mockDisputes.filter(d => d.type === "received" && d.status === "negada").length,
  };

  const sentStats = {
    open: mockDisputes.filter(d => d.type === "sent" && d.status === "em_analise").length,
    inSla: mockDisputes.filter(d => d.type === "sent" && d.slaRemaining !== "Expirado" && d.status !== "acatada" && d.status !== "negada").length,
    expiring24h: mockDisputes.filter(d => d.type === "sent" && d.slaRemaining.includes("h") && parseInt(d.slaRemaining) < 24).length,
    accepted: mockDisputes.filter(d => d.type === "sent" && d.status === "acatada").length,
    denied: mockDisputes.filter(d => d.type === "sent" && d.status === "negada").length,
  };

  const currentStats = activeTab === "received" ? receivedStats : sentStats;

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">Minhas Contestações</h1>
            <p className="text-muted-foreground mt-1">
              Gerencie contestações recebidas e enviadas de transferências PIX
            </p>
          </div>
          <Button onClick={() => setShowNewDisputeFlow(true)}>
            <Plus className="w-4 h-4 mr-2" />
            Contestar PIX
          </Button>
        </div>

        {/* KPIs */}
        <div className="grid grid-cols-5 gap-4">
          <Card>
            <CardHeader className="pb-3">
              <CardDescription>Abertas</CardDescription>
              <CardTitle className="text-2xl">{currentStats.open}</CardTitle>
            </CardHeader>
          </Card>
          <Card>
            <CardHeader className="pb-3">
              <CardDescription>Em SLA</CardDescription>
              <CardTitle className="text-2xl text-green-600">{currentStats.inSla}</CardTitle>
            </CardHeader>
          </Card>
          <Card>
            <CardHeader className="pb-3">
              <CardDescription>Expirando em 24h</CardDescription>
              <CardTitle className="text-2xl text-orange-600">{currentStats.expiring24h}</CardTitle>
            </CardHeader>
          </Card>
          <Card>
            <CardHeader className="pb-3">
              <CardDescription>Acatadas</CardDescription>
              <CardTitle className="text-2xl text-blue-600">{currentStats.accepted}</CardTitle>
            </CardHeader>
          </Card>
          <Card>
            <CardHeader className="pb-3">
              <CardDescription>Negadas</CardDescription>
              <CardTitle className="text-2xl text-red-600">{currentStats.denied}</CardTitle>
            </CardHeader>
          </Card>
        </div>

        <Card>
          <CardHeader>
            <Tabs value={activeTab} onValueChange={(v) => setActiveTab(v as "received" | "sent")}>
              <div className="flex items-center justify-between">
                <TabsList>
                  <TabsTrigger value="received">Recebidas</TabsTrigger>
                  <TabsTrigger value="sent">Enviadas</TabsTrigger>
                </TabsList>
                <Button variant="outline" size="sm" onClick={() => setShowFilters(!showFilters)}>
                  <Filter className="w-4 h-4 mr-2" />
                  Filtros
                </Button>
              </div>

              {showFilters && (
                <div className="grid grid-cols-4 gap-4 mt-4 p-4 border rounded-lg bg-muted/50">
                  <div>
                    <Label>Período</Label>
                    <Select defaultValue="hoje">
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="hoje">Dia atual</SelectItem>
                        <SelectItem value="ontem">Ontem</SelectItem>
                        <SelectItem value="3dias">Últimos 3 dias</SelectItem>
                        <SelectItem value="semana">Última semana</SelectItem>
                        <SelectItem value="mes">Último mês</SelectItem>
                        <SelectItem value="ano">Último ano</SelectItem>
                        <SelectItem value="custom">Personalizado</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label>Conta virtual</Label>
                    <Select defaultValue="todas">
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="todas">Todas</SelectItem>
                        <SelectItem value="principal">Principal</SelectItem>
                        <SelectItem value="subcontas">Somente Subcontas</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label>Status</Label>
                    <Select defaultValue="todos">
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="todos">Todos</SelectItem>
                        <SelectItem value="em_analise">Em análise</SelectItem>
                        <SelectItem value="aguardando_contraparte">Aguardando contraparte</SelectItem>
                        <SelectItem value="aguardando_cliente">Aguardando cliente</SelectItem>
                        <SelectItem value="acatada">Acatada</SelectItem>
                        <SelectItem value="negada">Negada</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label>Motivo</Label>
                    <Select defaultValue="todos">
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="todos">Todos</SelectItem>
                        <SelectItem value="valor_incorreto">Valor incorreto</SelectItem>
                        <SelectItem value="destinatario_incorreto">Destinatário incorreto</SelectItem>
                        <SelectItem value="pagamento_duplicado">Pagamento duplicado</SelectItem>
                        <SelectItem value="suspeita_fraude">Suspeita de fraude</SelectItem>
                        <SelectItem value="servico_nao_entregue">Serviço não entregue</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="col-span-2">
                    <Label>Busca livre (E2E, txid, NSU, favorecido)</Label>
                    <div className="relative">
                      <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                      <Input placeholder="Buscar..." className="pl-9" />
                    </div>
                  </div>
                  <div>
                    <Label>Valor mínimo</Label>
                    <Input type="number" placeholder="0,00" />
                  </div>
                  <div>
                    <Label>Valor máximo</Label>
                    <Input type="number" placeholder="0,00" />
                  </div>
                </div>
              )}

              <TabsContent value="received" className="mt-6">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Abertura</TableHead>
                      <TableHead>Referência</TableHead>
                      <TableHead>Origem</TableHead>
                      <TableHead>Destino</TableHead>
                      <TableHead>Contraparte</TableHead>
                      <TableHead>Motivo</TableHead>
                      <TableHead>Valor</TableHead>
                      <TableHead>SLA Restante</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Ações</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredDisputes.map((dispute) => (
                      <TableRow key={dispute.id} className="cursor-pointer hover:bg-muted/50" onClick={() => setSelectedDispute(dispute)}>
                        <TableCell className="font-medium">{dispute.opening}</TableCell>
                        <TableCell className="font-mono text-xs">{dispute.reference}</TableCell>
                        <TableCell>{dispute.accountOrigin}</TableCell>
                        <TableCell>{dispute.accountDestination}</TableCell>
                        <TableCell>{dispute.counterparty}</TableCell>
                        <TableCell>{dispute.reason}</TableCell>
                        <TableCell>R$ {dispute.value.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}</TableCell>
                        <TableCell>
                          <span className={dispute.slaRemaining === "Expirado" ? "text-destructive font-semibold" : ""}>
                            {dispute.slaRemaining}
                          </span>
                        </TableCell>
                        <TableCell>
                          <Badge variant={statusColors[dispute.status] as any}>
                            {statusLabels[dispute.status]}
                          </Badge>
                        </TableCell>
                        <TableCell>
                          <Button variant="ghost" size="sm" onClick={(e) => { e.stopPropagation(); setSelectedDispute(dispute); }}>
                            Ver detalhes
                          </Button>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </TabsContent>

              <TabsContent value="sent" className="mt-6">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Abertura</TableHead>
                      <TableHead>Referência</TableHead>
                      <TableHead>Origem</TableHead>
                      <TableHead>Destino</TableHead>
                      <TableHead>Contraparte</TableHead>
                      <TableHead>Motivo</TableHead>
                      <TableHead>Valor</TableHead>
                      <TableHead>SLA Restante</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Ações</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredDisputes.map((dispute) => (
                      <TableRow key={dispute.id} className="cursor-pointer hover:bg-muted/50" onClick={() => setSelectedDispute(dispute)}>
                        <TableCell className="font-medium">{dispute.opening}</TableCell>
                        <TableCell className="font-mono text-xs">{dispute.reference}</TableCell>
                        <TableCell>{dispute.accountOrigin}</TableCell>
                        <TableCell>{dispute.accountDestination}</TableCell>
                        <TableCell>{dispute.counterparty}</TableCell>
                        <TableCell>{dispute.reason}</TableCell>
                        <TableCell>R$ {dispute.value.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}</TableCell>
                        <TableCell>
                          <span className={dispute.slaRemaining === "Expirado" ? "text-destructive font-semibold" : ""}>
                            {dispute.slaRemaining}
                          </span>
                        </TableCell>
                        <TableCell>
                          <Badge variant={statusColors[dispute.status] as any}>
                            {statusLabels[dispute.status]}
                          </Badge>
                        </TableCell>
                        <TableCell>
                          <Button variant="ghost" size="sm" onClick={(e) => { e.stopPropagation(); setSelectedDispute(dispute); }}>
                            Ver detalhes
                          </Button>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </TabsContent>
            </Tabs>
          </CardHeader>
        </Card>
      </div>

      {/* Dispute Detail Drawer */}
      <Sheet open={!!selectedDispute} onOpenChange={(open) => !open && setSelectedDispute(null)}>
        <SheetContent className="w-[600px] sm:max-w-[600px] overflow-y-auto">
          <SheetHeader>
            <SheetTitle>Detalhes da Contestação</SheetTitle>
            <SheetDescription>
              Referência: {selectedDispute?.reference}
            </SheetDescription>
          </SheetHeader>

          {selectedDispute && (
            <div className="space-y-6 mt-6">
              {/* Summary */}
              <div>
                <h3 className="font-semibold mb-3">Resumo da Transação</h3>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Valor:</span>
                    <span className="font-semibold">R$ {selectedDispute.value.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Conta Origem:</span>
                    <span>{selectedDispute.accountOrigin}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Conta Destino:</span>
                    <span>{selectedDispute.accountDestination}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Contraparte:</span>
                    <span>{selectedDispute.counterparty}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Motivo:</span>
                    <span>{selectedDispute.reason}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Status:</span>
                    <Badge variant={statusColors[selectedDispute.status] as any}>
                      {statusLabels[selectedDispute.status]}
                    </Badge>
                  </div>
                </div>
              </div>

              {/* Description */}
              {selectedDispute.description && (
                <div>
                  <h3 className="font-semibold mb-2">Descrição</h3>
                  <p className="text-sm text-muted-foreground">{selectedDispute.description}</p>
                </div>
              )}

              {/* Timeline */}
              {selectedDispute.timeline && (
                <div>
                  <h3 className="font-semibold mb-3">Timeline</h3>
                  <div className="space-y-3">
                    {selectedDispute.timeline.map((event, idx) => (
                      <div key={idx} className="flex gap-3 text-sm">
                        <Clock className="w-4 h-4 mt-0.5 text-muted-foreground" />
                        <div className="flex-1">
                          <div className="flex items-center justify-between">
                            <span className="font-medium">{event.action}</span>
                            <span className="text-xs text-muted-foreground">{event.date}</span>
                          </div>
                          <span className="text-xs text-muted-foreground">por {event.user}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Evidence */}
              {selectedDispute.evidence && selectedDispute.evidence.length > 0 && (
                <div>
                  <h3 className="font-semibold mb-2">Evidências Anexadas</h3>
                  <div className="space-y-2">
                    {selectedDispute.evidence.map((file, idx) => (
                      <div key={idx} className="flex items-center gap-2 p-2 border rounded-lg">
                        <FileText className="w-4 h-4 text-muted-foreground" />
                        <span className="text-sm flex-1">{file}</span>
                        <Button variant="ghost" size="sm">
                          <Download className="w-4 h-4" />
                        </Button>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Actions */}
              <div className="space-y-2 pt-4 border-t">
                <h3 className="font-semibold mb-3">Ações</h3>
                <div className="grid grid-cols-2 gap-2">
                  <Button variant="outline" className="w-full">
                    <Reply className="w-4 h-4 mr-2" />
                    Responder
                  </Button>
                  <Button variant="outline" className="w-full">
                    <CheckCircle className="w-4 h-4 mr-2" />
                    Acatar
                  </Button>
                  <Button variant="outline" className="w-full">
                    <XCircle className="w-4 h-4 mr-2" />
                    Negar
                  </Button>
                  <Button variant="outline" className="w-full">
                    <UserPlus className="w-4 h-4 mr-2" />
                    Delegar
                  </Button>
                  <Button variant="outline" className="w-full col-span-2">
                    <Download className="w-4 h-4 mr-2" />
                    Exportar Caso
                  </Button>
                </div>
              </div>

              {/* Response Form */}
              <div className="space-y-3 pt-4 border-t">
                <h3 className="font-semibold">Adicionar Resposta</h3>
                <Textarea placeholder="Digite sua resposta ou comentário..." rows={4} />
                <div className="flex gap-2">
                  <Button variant="outline" className="flex-1">
                    Anexar arquivo
                  </Button>
                  <Button className="flex-1">Enviar resposta</Button>
                </div>
              </div>
            </div>
          )}
        </SheetContent>
      </Sheet>

      {/* New Dispute Flow Sheet */}
      <Sheet open={showNewDisputeFlow} onOpenChange={setShowNewDisputeFlow}>
        <SheetContent className="w-[600px] sm:max-w-[600px] overflow-y-auto">
          <SheetHeader>
            <SheetTitle>Contestar PIX</SheetTitle>
            <SheetDescription>
              Abra uma nova contestação de transferência PIX
            </SheetDescription>
          </SheetHeader>

          <div className="space-y-6 mt-6">
            {/* Step 1: Select Transaction */}
            <div className="space-y-3">
              <h3 className="font-semibold">1. Selecionar Transação</h3>
              <div className="space-y-2">
                <Label>Buscar por E2E/txid</Label>
                <div className="relative">
                  <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                  <Input placeholder="Digite o E2E ou txid..." className="pl-9" />
                </div>
              </div>
              <Alert>
                <AlertCircle className="h-4 w-4" />
                <AlertDescription>
                  A transação deve ter sido realizada nos últimos 30 dias e estar confirmada.
                </AlertDescription>
              </Alert>
            </div>

            {/* Step 2: Reason & Description */}
            <div className="space-y-3">
              <h3 className="font-semibold">2. Motivo & Descrição</h3>
              <div className="space-y-2">
                <Label>Motivo da contestação</Label>
                <Select>
                  <SelectTrigger>
                    <SelectValue placeholder="Selecione o motivo" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="valor_incorreto">Valor incorreto</SelectItem>
                    <SelectItem value="destinatario_incorreto">Destinatário incorreto</SelectItem>
                    <SelectItem value="pagamento_duplicado">Pagamento duplicado</SelectItem>
                    <SelectItem value="suspeita_fraude">Suspeita de fraude</SelectItem>
                    <SelectItem value="servico_nao_entregue">Serviço/produto não entregue</SelectItem>
                    <SelectItem value="outros">Outros</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label>Descrição detalhada</Label>
                <Textarea 
                  placeholder="Descreva em detalhes o motivo da contestação..." 
                  rows={4}
                />
              </div>
              <div className="space-y-2">
                <Label>Impacto solicitado</Label>
                <Select>
                  <SelectTrigger>
                    <SelectValue placeholder="Selecione" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="total">Devolução total</SelectItem>
                    <SelectItem value="parcial">Devolução parcial</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            {/* Step 3: Evidence */}
            <div className="space-y-3">
              <h3 className="font-semibold">3. Evidências</h3>
              <div className="border-2 border-dashed rounded-lg p-8 text-center">
                <FileText className="w-8 h-8 mx-auto mb-2 text-muted-foreground" />
                <p className="text-sm text-muted-foreground mb-2">
                  Arraste arquivos ou clique para selecionar
                </p>
                <p className="text-xs text-muted-foreground">
                  PDF, imagens ou CSV até 10MB cada
                </p>
              </div>
            </div>

            {/* Step 4: Review */}
            <div className="space-y-3">
              <h3 className="font-semibold">4. Responsáveis</h3>
              <div className="space-y-2">
                <Label>Responsável interno</Label>
                <Select>
                  <SelectTrigger>
                    <SelectValue placeholder="Selecione um responsável" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="admin">Admin User</SelectItem>
                    <SelectItem value="finance">Finance Team</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            {/* Actions */}
            <div className="flex gap-2 pt-4 border-t">
              <Button variant="outline" className="flex-1" onClick={() => setShowNewDisputeFlow(false)}>
                Cancelar
              </Button>
              <Button className="flex-1">
                Enviar Contestação
              </Button>
            </div>
          </div>
        </SheetContent>
      </Sheet>
    </DashboardLayout>
  );
};

export default Compliance;