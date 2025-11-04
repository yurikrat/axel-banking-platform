import { useState } from "react";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { 
  Shield, 
  Search, 
  Download,
  FileText,
  AlertTriangle,
  CheckCircle2,
  XCircle,
  Eye,
  Clock,
  User,
  Monitor,
  Lock,
  Filter
} from "lucide-react";
import { toast } from "@/hooks/use-toast";

// Mock data para logs de auditoria
const mockLogs = [
  {
    id: "log-001",
    timestamp: "2025-01-29 14:32:15",
    ator: "admin@betfinance.com",
    atorTipo: "usuario",
    acao: "alterou",
    objeto: "Política de Alçada",
    alvo: "Política de Aprovação - Marketing",
    resultado: "sucesso",
    ip: "192.168.1.100",
    dispositivo: "Chrome 120 / Windows 10",
    valorAntes: "1 aprovação até R$ 10.000",
    valorDepois: "2 aprovações até R$ 10.000",
    hash: "a7f5c8d9e2b4f1a3c6d8e9f0a1b2c3d4e5f6a7b8c9d0e1f2a3b4c5d6e7f8a9b0",
    sensivel: true,
  },
  {
    id: "log-002",
    timestamp: "2025-01-29 14:15:42",
    ator: "joao.silva@betfinance.com",
    atorTipo: "usuario",
    acao: "aprovou",
    objeto: "Transação",
    alvo: "Pagamento PIX - R$ 25.000",
    resultado: "sucesso",
    ip: "192.168.1.105",
    dispositivo: "Safari 17 / macOS 14",
    valorAntes: "Pendente (0/2 aprovações)",
    valorDepois: "Pendente (1/2 aprovações)",
    hash: "b8g6d9e0f3c5g2b4d7f9a0c2e4g6b8d0f2a4c6e8g0b2d4f6a8c0e2g4b6d8f0a2",
    sensivel: false,
  },
  {
    id: "log-003",
    timestamp: "2025-01-29 13:58:22",
    ator: "sistema@betfinance.com",
    atorTipo: "sistema",
    acao: "criou",
    objeto: "Agendamento",
    alvo: "Pagamento Recorrente - Fornecedor ABC",
    resultado: "sucesso",
    ip: "10.0.0.1",
    dispositivo: "Sistema Interno",
    valorAntes: null,
    valorDepois: "Agendamento mensal de R$ 12.500",
    hash: "c9h7e0f4d6h3c5e8g0c3f5h7e9c1f3h5e7c9f1h3e5c7h9e1f3h5c7e9h1f3c5h7e9",
    sensivel: false,
  },
  {
    id: "log-004",
    timestamp: "2025-01-29 12:45:10",
    ator: "admin@betfinance.com",
    atorTipo: "usuario",
    acao: "alterou",
    objeto: "Limite de Cartão",
    alvo: "Cartão Marketing - João Silva",
    resultado: "sucesso",
    ip: "192.168.1.100",
    dispositivo: "Chrome 120 / Windows 10",
    valorAntes: "Limite: R$ 5.000",
    valorDepois: "Limite: R$ 8.000",
    hash: "d0i8f1g5e7i4d6f9h1d4g6i8f0d2g4i6f8d0g2i4f6d8i0f2g4i6d8f0i2g4f6i8d0",
    sensivel: true,
  },
  {
    id: "log-005",
    timestamp: "2025-01-29 11:22:33",
    ator: "maria.santos@betfinance.com",
    atorTipo: "usuario",
    acao: "criou",
    objeto: "Transferência",
    alvo: "TED para Fornecedor XYZ - R$ 15.000",
    resultado: "erro",
    ip: "192.168.1.108",
    dispositivo: "Firefox 121 / Ubuntu 22.04",
    valorAntes: null,
    valorDepois: null,
    erro: "Saldo insuficiente na conta de origem",
    hash: "e1j9g2h6f8j5e7g0i2e5h7j9g1e3h5j7g9e1h3j5g7e9j1h3g5j7e9h1j3g5h7j9e1",
    sensivel: false,
  },
  {
    id: "log-006",
    timestamp: "2025-01-29 10:05:18",
    ator: "admin@betfinance.com",
    atorTipo: "usuario",
    acao: "alterou",
    objeto: "Usuário",
    alvo: "Permissões - maria.santos@betfinance.com",
    resultado: "sucesso",
    ip: "192.168.1.100",
    dispositivo: "Chrome 120 / Windows 10",
    valorAntes: "Papel: Usuário",
    valorDepois: "Papel: Gestor",
    hash: "f2k0h3i7g9k6f8h1j3f6i8k0h2f4i6k8h0f2i4k6h8f0k2i4h6k8f0i2k4h6i8k0f2",
    sensivel: true,
  },
];

const AuditoriaLogs = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [periodoFiltro, setPeriodoFiltro] = useState("ultimos-30-dias");
  const [atorFiltro, setAtorFiltro] = useState("todos");
  const [objetoFiltro, setObjetoFiltro] = useState("todos");
  const [acaoFiltro, setAcaoFiltro] = useState("todas");
  const [resultadoFiltro, setResultadoFiltro] = useState("todos");
  const [selectedLog, setSelectedLog] = useState<typeof mockLogs[0] | null>(null);

  const handleExport = (formato: string) => {
    toast({
      title: `Exportando ${formato.toUpperCase()}`,
      description: "Relatório assinado com hash de integridade será gerado",
    });
  };

  const getAcaoBadge = (acao: string) => {
    const variants: Record<string, { variant: "default" | "secondary" | "destructive" | "outline", icon: any }> = {
      criou: { variant: "default", icon: CheckCircle2 },
      alterou: { variant: "secondary", icon: AlertTriangle },
      aprovou: { variant: "default", icon: CheckCircle2 },
      rejeitou: { variant: "destructive", icon: XCircle },
    };
    const config = variants[acao] || { variant: "outline", icon: Eye };
    const Icon = config.icon;
    return (
      <Badge variant={config.variant} className="gap-1">
        <Icon className="w-3 h-3" />
        {acao}
      </Badge>
    );
  };

  const getResultadoBadge = (resultado: string) => {
    if (resultado === "sucesso") {
      return (
        <Badge variant="default" className="gap-1 bg-green-500">
          <CheckCircle2 className="w-3 h-3" />
          Sucesso
        </Badge>
      );
    }
    return (
      <Badge variant="destructive" className="gap-1">
        <XCircle className="w-3 h-3" />
        Erro
      </Badge>
    );
  };

  const filteredLogs = mockLogs.filter((log) => {
    const matchSearch = 
      searchTerm === "" ||
      log.ator.toLowerCase().includes(searchTerm.toLowerCase()) ||
      log.objeto.toLowerCase().includes(searchTerm.toLowerCase()) ||
      log.alvo.toLowerCase().includes(searchTerm.toLowerCase());

    const matchAtor = atorFiltro === "todos" || log.atorTipo === atorFiltro;
    const matchObjeto = objetoFiltro === "todos" || log.objeto === objetoFiltro;
    const matchAcao = acaoFiltro === "todas" || log.acao === acaoFiltro;
    const matchResultado = resultadoFiltro === "todos" || log.resultado === resultadoFiltro;

    return matchSearch && matchAtor && matchObjeto && matchAcao && matchResultado;
  });

  const logsAlertaSensivel = mockLogs.filter(log => log.sensivel);

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-foreground flex items-center gap-3">
              <Shield className="w-8 h-8" />
              Auditoria & Logs
            </h1>
            <p className="text-muted-foreground mt-2">
              Rastreamento completo de ações com integridade garantida
            </p>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm" onClick={() => handleExport("pdf")}>
              <FileText className="w-4 h-4 mr-2" />
              PDF Assinado
            </Button>
            <Button variant="outline" size="sm" onClick={() => handleExport("csv")}>
              <Download className="w-4 h-4 mr-2" />
              CSV
            </Button>
          </div>
        </div>

        {/* Alertas de Ações Sensíveis */}
        {logsAlertaSensivel.length > 0 && (
          <Card className="border-amber-500/50 bg-amber-500/5">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-amber-600 dark:text-amber-400">
                <AlertTriangle className="w-5 h-5" />
                Ações Sensíveis Detectadas
              </CardTitle>
              <CardDescription>
                {logsAlertaSensivel.length} ações que requerem atenção especial
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                {logsAlertaSensivel.slice(0, 3).map((log) => (
                  <div
                    key={log.id}
                    className="flex items-start justify-between p-3 rounded-lg bg-card border"
                  >
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <Lock className="w-4 h-4 text-amber-500" />
                        <span className="text-sm font-medium">{log.objeto}: {log.alvo}</span>
                      </div>
                      <p className="text-xs text-muted-foreground">
                        {log.ator} • {log.timestamp} • {log.ip}
                      </p>
                    </div>
                    <Sheet>
                      <SheetTrigger asChild>
                        <Button 
                          variant="outline" 
                          size="sm"
                          onClick={() => setSelectedLog(log)}
                        >
                          <Eye className="w-4 h-4 mr-2" />
                          Detalhes
                        </Button>
                      </SheetTrigger>
                      <SheetContent className="w-full sm:max-w-2xl overflow-y-auto">
                        {selectedLog && (
                          <>
                            <SheetHeader>
                              <SheetTitle>Detalhes do Log de Auditoria</SheetTitle>
                              <SheetDescription>
                                Informações completas e hash de integridade
                              </SheetDescription>
                            </SheetHeader>
                            <div className="mt-6 space-y-6">
                              {/* Informações Principais */}
                              <Card>
                                <CardHeader>
                                  <CardTitle className="text-base">Informações Principais</CardTitle>
                                </CardHeader>
                                <CardContent className="space-y-3">
                                  <div className="grid grid-cols-2 gap-3">
                                    <div>
                                      <Label className="text-xs text-muted-foreground">ID do Log</Label>
                                      <p className="text-sm font-mono">{selectedLog.id}</p>
                                    </div>
                                    <div>
                                      <Label className="text-xs text-muted-foreground">Timestamp</Label>
                                      <p className="text-sm font-mono">{selectedLog.timestamp}</p>
                                    </div>
                                    <div>
                                      <Label className="text-xs text-muted-foreground">Ator</Label>
                                      <p className="text-sm">{selectedLog.ator}</p>
                                    </div>
                                    <div>
                                      <Label className="text-xs text-muted-foreground">Tipo</Label>
                                      <Badge variant="outline" className="capitalize">
                                        {selectedLog.atorTipo}
                                      </Badge>
                                    </div>
                                    <div>
                                      <Label className="text-xs text-muted-foreground">Ação</Label>
                                      <div className="mt-1">{getAcaoBadge(selectedLog.acao)}</div>
                                    </div>
                                    <div>
                                      <Label className="text-xs text-muted-foreground">Resultado</Label>
                                      <div className="mt-1">{getResultadoBadge(selectedLog.resultado)}</div>
                                    </div>
                                  </div>
                                </CardContent>
                              </Card>

                              {/* Objeto e Alvo */}
                              <Card>
                                <CardHeader>
                                  <CardTitle className="text-base">Objeto & Alvo</CardTitle>
                                </CardHeader>
                                <CardContent className="space-y-3">
                                  <div>
                                    <Label className="text-xs text-muted-foreground">Tipo de Objeto</Label>
                                    <p className="text-sm font-medium">{selectedLog.objeto}</p>
                                  </div>
                                  <div>
                                    <Label className="text-xs text-muted-foreground">Alvo da Ação</Label>
                                    <p className="text-sm">{selectedLog.alvo}</p>
                                  </div>
                                </CardContent>
                              </Card>

                              {/* Mudanças (Diff) */}
                              {(selectedLog.valorAntes || selectedLog.valorDepois) && (
                                <Card>
                                  <CardHeader>
                                    <CardTitle className="text-base">Mudanças Realizadas</CardTitle>
                                  </CardHeader>
                                  <CardContent className="space-y-3">
                                    {selectedLog.valorAntes && (
                                      <div className="p-3 rounded-lg bg-red-500/10 border border-red-500/20">
                                        <Label className="text-xs text-red-600 dark:text-red-400">Valor Anterior</Label>
                                        <p className="text-sm mt-1">{selectedLog.valorAntes}</p>
                                      </div>
                                    )}
                                    {selectedLog.valorDepois && (
                                      <div className="p-3 rounded-lg bg-green-500/10 border border-green-500/20">
                                        <Label className="text-xs text-green-600 dark:text-green-400">Novo Valor</Label>
                                        <p className="text-sm mt-1">{selectedLog.valorDepois}</p>
                                      </div>
                                    )}
                                  </CardContent>
                                </Card>
                              )}

                              {/* Erro (se houver) */}
                              {selectedLog.resultado === "erro" && (selectedLog as any).erro && (
                                <Card className="border-red-500/50 bg-red-500/5">
                                  <CardHeader>
                                    <CardTitle className="text-base text-red-600 dark:text-red-400">
                                      Detalhes do Erro
                                    </CardTitle>
                                  </CardHeader>
                                  <CardContent>
                                    <p className="text-sm">{(selectedLog as any).erro}</p>
                                  </CardContent>
                                </Card>
                              )}

                              {/* Origem da Requisição */}
                              <Card>
                                <CardHeader>
                                  <CardTitle className="text-base">Origem da Requisição</CardTitle>
                                </CardHeader>
                                <CardContent className="space-y-3">
                                  <div>
                                    <Label className="text-xs text-muted-foreground">Endereço IP</Label>
                                    <p className="text-sm font-mono">{selectedLog.ip}</p>
                                  </div>
                                  <div>
                                    <Label className="text-xs text-muted-foreground">Dispositivo / Navegador</Label>
                                    <p className="text-sm">{selectedLog.dispositivo}</p>
                                  </div>
                                </CardContent>
                              </Card>

                              {/* Hash de Integridade */}
                              <Card className="border-primary/50 bg-primary/5">
                                <CardHeader>
                                  <CardTitle className="text-base flex items-center gap-2">
                                    <Shield className="w-4 h-4" />
                                    Hash de Integridade
                                  </CardTitle>
                                  <CardDescription>
                                    SHA-256 garantindo imutabilidade do registro
                                  </CardDescription>
                                </CardHeader>
                                <CardContent>
                                  <div className="p-3 rounded-lg bg-muted font-mono text-xs break-all">
                                    {selectedLog.hash}
                                  </div>
                                  <div className="mt-3 flex items-center gap-2 text-xs text-muted-foreground">
                                    <CheckCircle2 className="w-4 h-4 text-green-500" />
                                    Hash verificado e validado
                                  </div>
                                </CardContent>
                              </Card>

                              {/* Ação Sensível */}
                              {selectedLog.sensivel && (
                                <Card className="border-amber-500/50 bg-amber-500/5">
                                  <CardHeader>
                                    <CardTitle className="text-base flex items-center gap-2 text-amber-600 dark:text-amber-400">
                                      <AlertTriangle className="w-4 h-4" />
                                      Ação Sensível
                                    </CardTitle>
                                  </CardHeader>
                                  <CardContent>
                                    <p className="text-sm text-muted-foreground">
                                      Esta ação foi marcada como sensível e requer atenção especial da equipe de segurança.
                                    </p>
                                  </CardContent>
                                </Card>
                              )}
                            </div>
                          </>
                        )}
                      </SheetContent>
                    </Sheet>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        )}

        {/* Filtros Avançados */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-lg">
              <Filter className="w-5 h-5" />
              Filtros Avançados
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-4">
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
                    <SelectItem value="ultimos-90-dias">Últimos 90 dias</SelectItem>
                    <SelectItem value="ano-atual">Ano atual</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label>Ator</Label>
                <Select value={atorFiltro} onValueChange={setAtorFiltro}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="todos">Todos</SelectItem>
                    <SelectItem value="usuario">Usuário</SelectItem>
                    <SelectItem value="sistema">Sistema</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label>Tipo de Objeto</Label>
                <Select value={objetoFiltro} onValueChange={setObjetoFiltro}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="todos">Todos</SelectItem>
                    <SelectItem value="Conta">Conta</SelectItem>
                    <SelectItem value="Cartão">Cartão</SelectItem>
                    <SelectItem value="Política de Alçada">Política de Alçada</SelectItem>
                    <SelectItem value="Transação">Transação</SelectItem>
                    <SelectItem value="Agendamento">Agendamento</SelectItem>
                    <SelectItem value="Usuário">Usuário</SelectItem>
                    <SelectItem value="Transferência">Transferência</SelectItem>
                    <SelectItem value="Limite de Cartão">Limite de Cartão</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label>Ação</Label>
                <Select value={acaoFiltro} onValueChange={setAcaoFiltro}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="todas">Todas</SelectItem>
                    <SelectItem value="criou">Criou</SelectItem>
                    <SelectItem value="alterou">Alterou</SelectItem>
                    <SelectItem value="aprovou">Aprovou</SelectItem>
                    <SelectItem value="rejeitou">Rejeitou</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label>Resultado</Label>
                <Select value={resultadoFiltro} onValueChange={setResultadoFiltro}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="todos">Todos</SelectItem>
                    <SelectItem value="sucesso">Sucesso</SelectItem>
                    <SelectItem value="erro">Erro</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="mt-4">
              <Label>Busca Full-Text</Label>
              <div className="relative mt-2">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input
                  placeholder="Buscar por ator, objeto, alvo..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-9"
                />
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Tabela de Logs */}
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle>Registro de Auditoria</CardTitle>
                <CardDescription>
                  {filteredLogs.length} registros encontrados • Append-only com timestamp confiável
                </CardDescription>
              </div>
              <Badge variant="secondary" className="gap-1">
                <Clock className="w-3 h-3" />
                Retenção: 7 anos
              </Badge>
            </div>
          </CardHeader>
          <CardContent>
            <div className="rounded-lg border">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Data/Hora</TableHead>
                    <TableHead>Ator</TableHead>
                    <TableHead>Ação</TableHead>
                    <TableHead>Objeto & Alvo</TableHead>
                    <TableHead>Diff</TableHead>
                    <TableHead>Origem</TableHead>
                    <TableHead>Resultado</TableHead>
                    <TableHead className="text-right">Ações</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredLogs.map((log) => (
                    <TableRow key={log.id} className={log.sensivel ? "bg-amber-500/5" : ""}>
                      <TableCell className="font-mono text-xs">
                        <div className="flex items-center gap-2">
                          {log.sensivel && (
                            <Lock className="w-3 h-3 text-amber-500" />
                          )}
                          {log.timestamp}
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <User className="w-4 h-4 text-muted-foreground" />
                          <div>
                            <p className="text-sm font-medium">{log.ator}</p>
                            <p className="text-xs text-muted-foreground capitalize">{log.atorTipo}</p>
                          </div>
                        </div>
                      </TableCell>
                      <TableCell>
                        {getAcaoBadge(log.acao)}
                      </TableCell>
                      <TableCell>
                        <div>
                          <p className="text-sm font-medium">{log.objeto}</p>
                          <p className="text-xs text-muted-foreground">{log.alvo}</p>
                        </div>
                      </TableCell>
                      <TableCell className="max-w-xs">
                        {log.valorAntes && (
                          <div className="space-y-1">
                            <p className="text-xs text-red-600 dark:text-red-400 truncate">
                              - {log.valorAntes}
                            </p>
                            {log.valorDepois && (
                              <p className="text-xs text-green-600 dark:text-green-400 truncate">
                                + {log.valorDepois}
                              </p>
                            )}
                          </div>
                        )}
                        {!log.valorAntes && log.valorDepois && (
                          <p className="text-xs text-green-600 dark:text-green-400 truncate">
                            + {log.valorDepois}
                          </p>
                        )}
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <Monitor className="w-4 h-4 text-muted-foreground" />
                          <div>
                            <p className="text-xs font-mono">{log.ip}</p>
                            <p className="text-xs text-muted-foreground truncate max-w-[150px]">
                              {log.dispositivo}
                            </p>
                          </div>
                        </div>
                      </TableCell>
                      <TableCell>
                        {getResultadoBadge(log.resultado)}
                      </TableCell>
                      <TableCell className="text-right">
                        <Sheet>
                          <SheetTrigger asChild>
                            <Button 
                              variant="ghost" 
                              size="sm"
                              onClick={() => setSelectedLog(log)}
                            >
                              <Eye className="w-4 h-4" />
                            </Button>
                          </SheetTrigger>
                          <SheetContent className="w-full sm:max-w-2xl overflow-y-auto">
                            {selectedLog && (
                              <>
                                <SheetHeader>
                                  <SheetTitle>Detalhes do Log de Auditoria</SheetTitle>
                                  <SheetDescription>
                                    Informações completas e hash de integridade
                                  </SheetDescription>
                                </SheetHeader>
                                <div className="mt-6 space-y-6">
                                  <Card>
                                    <CardHeader>
                                      <CardTitle className="text-base">Informações Principais</CardTitle>
                                    </CardHeader>
                                    <CardContent className="space-y-3">
                                      <div className="grid grid-cols-2 gap-3">
                                        <div>
                                          <Label className="text-xs text-muted-foreground">ID do Log</Label>
                                          <p className="text-sm font-mono">{selectedLog.id}</p>
                                        </div>
                                        <div>
                                          <Label className="text-xs text-muted-foreground">Timestamp</Label>
                                          <p className="text-sm font-mono">{selectedLog.timestamp}</p>
                                        </div>
                                        <div>
                                          <Label className="text-xs text-muted-foreground">Ator</Label>
                                          <p className="text-sm">{selectedLog.ator}</p>
                                        </div>
                                        <div>
                                          <Label className="text-xs text-muted-foreground">Tipo</Label>
                                          <Badge variant="outline" className="capitalize">
                                            {selectedLog.atorTipo}
                                          </Badge>
                                        </div>
                                        <div>
                                          <Label className="text-xs text-muted-foreground">Ação</Label>
                                          <div className="mt-1">{getAcaoBadge(selectedLog.acao)}</div>
                                        </div>
                                        <div>
                                          <Label className="text-xs text-muted-foreground">Resultado</Label>
                                          <div className="mt-1">{getResultadoBadge(selectedLog.resultado)}</div>
                                        </div>
                                      </div>
                                    </CardContent>
                                  </Card>

                                  <Card>
                                    <CardHeader>
                                      <CardTitle className="text-base">Objeto & Alvo</CardTitle>
                                    </CardHeader>
                                    <CardContent className="space-y-3">
                                      <div>
                                        <Label className="text-xs text-muted-foreground">Tipo de Objeto</Label>
                                        <p className="text-sm font-medium">{selectedLog.objeto}</p>
                                      </div>
                                      <div>
                                        <Label className="text-xs text-muted-foreground">Alvo da Ação</Label>
                                        <p className="text-sm">{selectedLog.alvo}</p>
                                      </div>
                                    </CardContent>
                                  </Card>

                                  {(selectedLog.valorAntes || selectedLog.valorDepois) && (
                                    <Card>
                                      <CardHeader>
                                        <CardTitle className="text-base">Mudanças Realizadas</CardTitle>
                                      </CardHeader>
                                      <CardContent className="space-y-3">
                                        {selectedLog.valorAntes && (
                                          <div className="p-3 rounded-lg bg-red-500/10 border border-red-500/20">
                                            <Label className="text-xs text-red-600 dark:text-red-400">Valor Anterior</Label>
                                            <p className="text-sm mt-1">{selectedLog.valorAntes}</p>
                                          </div>
                                        )}
                                        {selectedLog.valorDepois && (
                                          <div className="p-3 rounded-lg bg-green-500/10 border border-green-500/20">
                                            <Label className="text-xs text-green-600 dark:text-green-400">Novo Valor</Label>
                                            <p className="text-sm mt-1">{selectedLog.valorDepois}</p>
                                          </div>
                                        )}
                                      </CardContent>
                                    </Card>
                                  )}

                                  <Card>
                                    <CardHeader>
                                      <CardTitle className="text-base">Origem da Requisição</CardTitle>
                                    </CardHeader>
                                    <CardContent className="space-y-3">
                                      <div>
                                        <Label className="text-xs text-muted-foreground">Endereço IP</Label>
                                        <p className="text-sm font-mono">{selectedLog.ip}</p>
                                      </div>
                                      <div>
                                        <Label className="text-xs text-muted-foreground">Dispositivo / Navegador</Label>
                                        <p className="text-sm">{selectedLog.dispositivo}</p>
                                      </div>
                                    </CardContent>
                                  </Card>

                                  <Card className="border-primary/50 bg-primary/5">
                                    <CardHeader>
                                      <CardTitle className="text-base flex items-center gap-2">
                                        <Shield className="w-4 h-4" />
                                        Hash de Integridade
                                      </CardTitle>
                                      <CardDescription>
                                        SHA-256 garantindo imutabilidade do registro
                                      </CardDescription>
                                    </CardHeader>
                                    <CardContent>
                                      <div className="p-3 rounded-lg bg-muted font-mono text-xs break-all">
                                        {selectedLog.hash}
                                      </div>
                                      <div className="mt-3 flex items-center gap-2 text-xs text-muted-foreground">
                                        <CheckCircle2 className="w-4 h-4 text-green-500" />
                                        Hash verificado e validado
                                      </div>
                                    </CardContent>
                                  </Card>
                                </div>
                              </>
                            )}
                          </SheetContent>
                        </Sheet>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </CardContent>
        </Card>

        {/* Informações de Segurança */}
        <Card className="border-primary/50">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Shield className="w-5 h-5" />
              Garantias de Segurança
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-green-600 dark:text-green-400">
                  <CheckCircle2 className="w-5 h-5" />
                  <span className="font-medium">Imutabilidade</span>
                </div>
                <p className="text-sm text-muted-foreground">
                  Logs append-only garantem que nenhum registro pode ser alterado ou excluído
                </p>
              </div>
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-blue-600 dark:text-blue-400">
                  <Clock className="w-5 h-5" />
                  <span className="font-medium">Timestamp Confiável</span>
                </div>
                <p className="text-sm text-muted-foreground">
                  Carimbos de tempo sincronizados com servidor NTP certificado
                </p>
              </div>
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-purple-600 dark:text-purple-400">
                  <Search className="w-5 h-5" />
                  <span className="font-medium">Busca Full-Text</span>
                </div>
                <p className="text-sm text-muted-foreground">
                  Indexação completa permitindo busca rápida em milhões de registros
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
};

export default AuditoriaLogs;
