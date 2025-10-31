import { useState } from "react";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Switch } from "@/components/ui/switch";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from "@/components/ui/alert-dialog";
import { Shield, Plus, Edit, Eye, CheckCircle, XCircle, AlertTriangle, Play, Save, Clock, User, Wallet as WalletIcon, CreditCard } from "lucide-react";
import { toast } from "sonner";
import { Textarea } from "@/components/ui/textarea";

// Mock data
const mockPoliticas = [
  {
    id: "POL001",
    nome: "Política Principal - Padrão",
    escopo: "conta",
    alvo: "principal",
    status: "ativa",
    versao: "1.2",
    limites: {
      porHora: 5000,
      porDia: 20000,
      porMes: 100000,
      saldoMinimo: 1000
    },
    horarios: { inicio: "06:00", fim: "22:00" },
    cutoff: "18:00",
    autoBloqueio: true,
    criadoEm: "2025-01-15",
    atualizadoEm: "2025-03-20"
  },
  {
    id: "POL002",
    nome: "Política Marketing - Permissiva",
    escopo: "conta",
    alvo: "marketing",
    status: "ativa",
    versao: "1.0",
    limites: {
      porHora: 10000,
      porDia: 30000,
      porMes: 150000,
      saldoMinimo: 500
    },
    horarios: { inicio: "00:00", fim: "23:59" },
    cutoff: "20:00",
    autoBloqueio: false,
    criadoEm: "2025-02-10",
    atualizadoEm: "2025-02-10"
  },
  {
    id: "POL003",
    nome: "Política Cartão Corporativo",
    escopo: "cartao",
    alvo: "CARD001",
    status: "ativa",
    versao: "1.1",
    limites: {
      porHora: 2000,
      porDia: 5000,
      porMes: 20000,
      saldoMinimo: 0
    },
    horarios: { inicio: "08:00", fim: "20:00" },
    cutoff: "19:00",
    autoBloqueio: true,
    criadoEm: "2025-03-01",
    atualizadoEm: "2025-03-15"
  }
];

const statusColors = {
  ativa: "bg-green-500/10 text-green-500 border-green-500/20",
  inativa: "bg-gray-500/10 text-gray-500 border-gray-500/20",
  rascunho: "bg-yellow-500/10 text-yellow-500 border-yellow-500/20"
};

const statusLabels = {
  ativa: "Ativa",
  inativa: "Inativa",
  rascunho: "Rascunho"
};

const escopoIcons = {
  conta: WalletIcon,
  usuario: User,
  cartao: CreditCard
};

export default function LimitesPoliticas() {
  const [politicas, setPoliticas] = useState(mockPoliticas);
  const [selectedPolitica, setSelectedPolitica] = useState<typeof mockPoliticas[0] | null>(null);
  const [simulacao, setSimulacao] = useState({
    valor: "",
    horario: "",
    conta: "principal",
    resultado: null as "aprovado" | "bloqueado" | "aprovacao" | null
  });

  const [formData, setFormData] = useState({
    nome: "",
    escopo: "conta",
    alvo: "principal",
    limiteHora: "",
    limiteDia: "",
    limiteMes: "",
    saldoMinimo: "",
    horarioInicio: "06:00",
    horarioFim: "22:00",
    cutoff: "18:00",
    autoBloqueio: true,
    deteccaoAnomalia: true,
    favorecidosPermitidos: "",
    favorecidosBloqueados: ""
  });

  const handleCriarPolitica = () => {
    if (!formData.nome || !formData.limiteDia) {
      toast.error("Preencha os campos obrigatórios");
      return;
    }

    const novaPolitica = {
      id: `POL${String(politicas.length + 1).padStart(3, '0')}`,
      nome: formData.nome,
      escopo: formData.escopo,
      alvo: formData.alvo,
      status: "rascunho" as const,
      versao: "1.0",
      limites: {
        porHora: parseFloat(formData.limiteHora) || 0,
        porDia: parseFloat(formData.limiteDia),
        porMes: parseFloat(formData.limiteMes) || 0,
        saldoMinimo: parseFloat(formData.saldoMinimo) || 0
      },
      horarios: {
        inicio: formData.horarioInicio,
        fim: formData.horarioFim
      },
      cutoff: formData.cutoff,
      autoBloqueio: formData.autoBloqueio,
      criadoEm: new Date().toISOString().split('T')[0],
      atualizadoEm: new Date().toISOString().split('T')[0]
    };

    setPoliticas([novaPolitica, ...politicas]);
    toast.success("Política criada como rascunho");
    
    // Reset form
    setFormData({
      nome: "",
      escopo: "conta",
      alvo: "principal",
      limiteHora: "",
      limiteDia: "",
      limiteMes: "",
      saldoMinimo: "",
      horarioInicio: "06:00",
      horarioFim: "22:00",
      cutoff: "18:00",
      autoBloqueio: true,
      deteccaoAnomalia: true,
      favorecidosPermitidos: "",
      favorecidosBloqueados: ""
    });
  };

  const handlePublicarPolitica = (id: string) => {
    setPoliticas(politicas.map(p => {
      if (p.id === id) {
        const versaoAtual = parseFloat(p.versao);
        return { 
          ...p, 
          status: "ativa" as const,
          versao: (versaoAtual + 0.1).toFixed(1),
          atualizadoEm: new Date().toISOString().split('T')[0]
        };
      }
      return p;
    }));
    toast.success("Política publicada e ativada");
  };

  const handleDesativarPolitica = (id: string) => {
    setPoliticas(politicas.map(p => 
      p.id === id ? { ...p, status: "inativa" as const } : p
    ));
    toast.success("Política desativada");
  };

  const handleSimular = () => {
    if (!simulacao.valor || !simulacao.horario) {
      toast.error("Preencha todos os campos da simulação");
      return;
    }

    const valor = parseFloat(simulacao.valor);
    const horario = simulacao.horario;
    
    // Encontra política aplicável
    const politicaAplicavel = politicas.find(p => 
      p.status === "ativa" && 
      p.escopo === "conta" && 
      p.alvo === simulacao.conta
    );

    if (!politicaAplicavel) {
      setSimulacao({ ...simulacao, resultado: "bloqueado" });
      toast.error("Nenhuma política ativa encontrada");
      return;
    }

    // Verifica horário
    const [hora] = horario.split(':');
    const [horaInicio] = politicaAplicavel.horarios.inicio.split(':');
    const [horaFim] = politicaAplicavel.horarios.fim.split(':');
    
    if (parseInt(hora) < parseInt(horaInicio) || parseInt(hora) > parseInt(horaFim)) {
      setSimulacao({ ...simulacao, resultado: "bloqueado" });
      toast.warning("Transação bloqueada: Fora do horário permitido");
      return;
    }

    // Verifica limite
    if (valor > politicaAplicavel.limites.porHora) {
      setSimulacao({ ...simulacao, resultado: "aprovacao" });
      toast.warning("Transação requer aprovação: Excede limite por hora");
      return;
    }

    setSimulacao({ ...simulacao, resultado: "aprovado" });
    toast.success("Transação aprovada conforme política");
  };

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Limites & Políticas</h1>
          <p className="text-muted-foreground mt-1">Configure políticas de controle e segurança</p>
        </div>

        <Tabs defaultValue="politicas" className="space-y-6">
          <TabsList className="grid w-full max-w-2xl grid-cols-3">
            <TabsTrigger value="politicas">Políticas Ativas</TabsTrigger>
            <TabsTrigger value="criar">Criar Política</TabsTrigger>
            <TabsTrigger value="simular">Simular</TabsTrigger>
          </TabsList>

          <TabsContent value="politicas" className="space-y-6">
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle>Políticas Configuradas</CardTitle>
                    <CardDescription>Gerencie políticas de limites e controles</CardDescription>
                  </div>
                  <Button variant="cta">
                    <Plus className="w-4 h-4 mr-2" />
                    Nova Política
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                <div className="rounded-md border">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Nome</TableHead>
                        <TableHead>Escopo</TableHead>
                        <TableHead>Alvo</TableHead>
                        <TableHead>Versão</TableHead>
                        <TableHead>Status</TableHead>
                        <TableHead className="text-right">Ações</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {politicas.map((politica) => {
                        const EscopoIcon = escopoIcons[politica.escopo as keyof typeof escopoIcons];
                        return (
                          <TableRow key={politica.id}>
                            <TableCell>
                              <div className="flex items-center gap-2">
                                <Shield className="w-4 h-4 text-primary" />
                                <span className="font-medium">{politica.nome}</span>
                              </div>
                            </TableCell>
                            <TableCell>
                              <div className="flex items-center gap-2">
                                <EscopoIcon className="w-4 h-4 text-muted-foreground" />
                                <span className="capitalize">{politica.escopo}</span>
                              </div>
                            </TableCell>
                            <TableCell className="capitalize">{politica.alvo}</TableCell>
                            <TableCell>
                              <Badge variant="outline">v{politica.versao}</Badge>
                            </TableCell>
                            <TableCell>
                              <Badge variant="outline" className={statusColors[politica.status]}>
                                {statusLabels[politica.status]}
                              </Badge>
                            </TableCell>
                            <TableCell className="text-right">
                              <Sheet>
                                <SheetTrigger asChild>
                                  <Button 
                                    variant="ghost" 
                                    size="sm"
                                    onClick={() => setSelectedPolitica(politica)}
                                  >
                                    <Eye className="w-4 h-4" />
                                  </Button>
                                </SheetTrigger>
                                <SheetContent className="w-full sm:max-w-lg overflow-y-auto">
                                  <SheetHeader>
                                    <SheetTitle>{selectedPolitica?.nome}</SheetTitle>
                                    <SheetDescription>
                                      Versão {selectedPolitica?.versao} • {selectedPolitica?.status}
                                    </SheetDescription>
                                  </SheetHeader>
                                  {selectedPolitica && (
                                    <div className="space-y-6 mt-6">
                                      <div className="space-y-4">
                                        <div>
                                          <p className="text-sm text-muted-foreground">Status</p>
                                          <Badge variant="outline" className={statusColors[selectedPolitica.status]}>
                                            {statusLabels[selectedPolitica.status]}
                                          </Badge>
                                        </div>

                                        <div className="grid grid-cols-2 gap-4">
                                          <div>
                                            <p className="text-sm text-muted-foreground">Escopo</p>
                                            <p className="font-medium capitalize">{selectedPolitica.escopo}</p>
                                          </div>
                                          <div>
                                            <p className="text-sm text-muted-foreground">Alvo</p>
                                            <p className="font-medium capitalize">{selectedPolitica.alvo}</p>
                                          </div>
                                        </div>

                                        <div className="space-y-3 p-4 border rounded-lg">
                                          <h4 className="font-semibold text-sm">Limites Configurados</h4>
                                          <div className="grid grid-cols-2 gap-3 text-sm">
                                            <div>
                                              <p className="text-muted-foreground">Por Hora</p>
                                              <p className="font-semibold">
                                                R$ {selectedPolitica.limites.porHora.toLocaleString('pt-BR')}
                                              </p>
                                            </div>
                                            <div>
                                              <p className="text-muted-foreground">Por Dia</p>
                                              <p className="font-semibold">
                                                R$ {selectedPolitica.limites.porDia.toLocaleString('pt-BR')}
                                              </p>
                                            </div>
                                            <div>
                                              <p className="text-muted-foreground">Por Mês</p>
                                              <p className="font-semibold">
                                                R$ {selectedPolitica.limites.porMes.toLocaleString('pt-BR')}
                                              </p>
                                            </div>
                                            <div>
                                              <p className="text-muted-foreground">Saldo Mínimo</p>
                                              <p className="font-semibold">
                                                R$ {selectedPolitica.limites.saldoMinimo.toLocaleString('pt-BR')}
                                              </p>
                                            </div>
                                          </div>
                                        </div>

                                        <div className="space-y-3 p-4 border rounded-lg">
                                          <h4 className="font-semibold text-sm">Horários e Cutoff</h4>
                                          <div className="grid grid-cols-3 gap-3 text-sm">
                                            <div>
                                              <p className="text-muted-foreground">Início</p>
                                              <p className="font-semibold">{selectedPolitica.horarios.inicio}</p>
                                            </div>
                                            <div>
                                              <p className="text-muted-foreground">Fim</p>
                                              <p className="font-semibold">{selectedPolitica.horarios.fim}</p>
                                            </div>
                                            <div>
                                              <p className="text-muted-foreground">Cutoff</p>
                                              <p className="font-semibold">{selectedPolitica.cutoff}</p>
                                            </div>
                                          </div>
                                        </div>

                                        <div className="space-y-3 p-4 border rounded-lg">
                                          <h4 className="font-semibold text-sm">Controles Avançados</h4>
                                          <div className="space-y-2">
                                            <div className="flex items-center justify-between">
                                              <span className="text-sm">Auto-bloqueio</span>
                                              <Badge variant={selectedPolitica.autoBloqueio ? "default" : "outline"}>
                                                {selectedPolitica.autoBloqueio ? "Ativo" : "Inativo"}
                                              </Badge>
                                            </div>
                                            <div className="flex items-center justify-between">
                                              <span className="text-sm">Detecção de Anomalias</span>
                                              <Badge variant="default">Ativo</Badge>
                                            </div>
                                          </div>
                                        </div>

                                        <div className="grid grid-cols-2 gap-4 text-sm">
                                          <div>
                                            <p className="text-muted-foreground">Criado em</p>
                                            <p className="font-medium">
                                              {new Date(selectedPolitica.criadoEm).toLocaleDateString('pt-BR')}
                                            </p>
                                          </div>
                                          <div>
                                            <p className="text-muted-foreground">Atualizado em</p>
                                            <p className="font-medium">
                                              {new Date(selectedPolitica.atualizadoEm).toLocaleDateString('pt-BR')}
                                            </p>
                                          </div>
                                        </div>
                                      </div>

                                      <div className="space-y-3 pt-4 border-t">
                                        {selectedPolitica.status === "rascunho" && (
                                          <Button 
                                            variant="cta" 
                                            className="w-full"
                                            onClick={() => handlePublicarPolitica(selectedPolitica.id)}
                                          >
                                            <CheckCircle className="w-4 h-4 mr-2" />
                                            Publicar Política
                                          </Button>
                                        )}

                                        {selectedPolitica.status === "ativa" && (
                                          <>
                                            <Button variant="outline" className="w-full">
                                              <Edit className="w-4 h-4 mr-2" />
                                              Editar Política
                                            </Button>
                                            <AlertDialog>
                                              <AlertDialogTrigger asChild>
                                                <Button variant="outline" className="w-full text-destructive hover:text-destructive">
                                                  <XCircle className="w-4 h-4 mr-2" />
                                                  Desativar Política
                                                </Button>
                                              </AlertDialogTrigger>
                                              <AlertDialogContent>
                                                <AlertDialogHeader>
                                                  <AlertDialogTitle>Desativar Política</AlertDialogTitle>
                                                  <AlertDialogDescription>
                                                    Esta política será desativada e não será mais aplicada às transações.
                                                  </AlertDialogDescription>
                                                </AlertDialogHeader>
                                                <AlertDialogFooter>
                                                  <AlertDialogCancel>Cancelar</AlertDialogCancel>
                                                  <AlertDialogAction onClick={() => handleDesativarPolitica(selectedPolitica.id)}>
                                                    Desativar
                                                  </AlertDialogAction>
                                                </AlertDialogFooter>
                                              </AlertDialogContent>
                                            </AlertDialog>
                                          </>
                                        )}
                                      </div>
                                    </div>
                                  )}
                                </SheetContent>
                              </Sheet>
                            </TableCell>
                          </TableRow>
                        );
                      })}
                    </TableBody>
                  </Table>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="criar" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Criar Nova Política</CardTitle>
                <CardDescription>Configure limites e regras de controle</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-2">
                  <Label htmlFor="nome">Nome da Política *</Label>
                  <Input
                    id="nome"
                    placeholder="Ex: Política Marketing - Alta Permissividade"
                    value={formData.nome}
                    onChange={(e) => setFormData({ ...formData, nome: e.target.value })}
                  />
                </div>

                <div className="grid gap-6 md:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="escopo">Escopo *</Label>
                    <Select value={formData.escopo} onValueChange={(value) => setFormData({ ...formData, escopo: value })}>
                      <SelectTrigger id="escopo">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="conta">Conta</SelectItem>
                        <SelectItem value="usuario">Usuário</SelectItem>
                        <SelectItem value="cartao">Cartão</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="alvo">Alvo *</Label>
                    <Select value={formData.alvo} onValueChange={(value) => setFormData({ ...formData, alvo: value })}>
                      <SelectTrigger id="alvo">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {formData.escopo === "conta" && (
                          <>
                            <SelectItem value="principal">Conta Principal</SelectItem>
                            <SelectItem value="marketing">Conta Marketing</SelectItem>
                            <SelectItem value="operacional">Conta Operacional</SelectItem>
                          </>
                        )}
                        {formData.escopo === "usuario" && (
                          <>
                            <SelectItem value="user001">Admin User</SelectItem>
                            <SelectItem value="user002">Manager User</SelectItem>
                          </>
                        )}
                        {formData.escopo === "cartao" && (
                          <>
                            <SelectItem value="CARD001">Cartão Principal</SelectItem>
                            <SelectItem value="CARD002">Cartão Marketing</SelectItem>
                          </>
                        )}
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="space-y-4 p-4 border rounded-lg">
                  <h3 className="font-semibold">Limites por Janela de Tempo</h3>
                  
                  <div className="grid gap-4 md:grid-cols-3">
                    <div className="space-y-2">
                      <Label htmlFor="limiteHora">Limite por Hora</Label>
                      <Input
                        id="limiteHora"
                        type="number"
                        placeholder="5000.00"
                        step="0.01"
                        value={formData.limiteHora}
                        onChange={(e) => setFormData({ ...formData, limiteHora: e.target.value })}
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="limiteDia">Limite por Dia *</Label>
                      <Input
                        id="limiteDia"
                        type="number"
                        placeholder="20000.00"
                        step="0.01"
                        value={formData.limiteDia}
                        onChange={(e) => setFormData({ ...formData, limiteDia: e.target.value })}
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="limiteMes">Limite por Mês</Label>
                      <Input
                        id="limiteMes"
                        type="number"
                        placeholder="100000.00"
                        step="0.01"
                        value={formData.limiteMes}
                        onChange={(e) => setFormData({ ...formData, limiteMes: e.target.value })}
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="saldoMinimo">Saldo Mínimo Requerido</Label>
                    <Input
                      id="saldoMinimo"
                      type="number"
                      placeholder="1000.00"
                      step="0.01"
                      value={formData.saldoMinimo}
                      onChange={(e) => setFormData({ ...formData, saldoMinimo: e.target.value })}
                    />
                  </div>
                </div>

                <div className="space-y-4 p-4 border rounded-lg">
                  <h3 className="font-semibold">Horários Permitidos</h3>
                  
                  <div className="grid gap-4 md:grid-cols-3">
                    <div className="space-y-2">
                      <Label htmlFor="horarioInicio">Horário Início</Label>
                      <Input
                        id="horarioInicio"
                        type="time"
                        value={formData.horarioInicio}
                        onChange={(e) => setFormData({ ...formData, horarioInicio: e.target.value })}
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="horarioFim">Horário Fim</Label>
                      <Input
                        id="horarioFim"
                        type="time"
                        value={formData.horarioFim}
                        onChange={(e) => setFormData({ ...formData, horarioFim: e.target.value })}
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="cutoff">Horário de Cutoff</Label>
                      <Input
                        id="cutoff"
                        type="time"
                        value={formData.cutoff}
                        onChange={(e) => setFormData({ ...formData, cutoff: e.target.value })}
                      />
                    </div>
                  </div>
                </div>

                <div className="space-y-4 p-4 border rounded-lg">
                  <h3 className="font-semibold">Regras Avançadas</h3>
                  
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div className="space-y-0.5">
                        <Label>Auto-bloqueio</Label>
                        <p className="text-sm text-muted-foreground">
                          Bloquear automaticamente quando limites são excedidos
                        </p>
                      </div>
                      <Switch
                        checked={formData.autoBloqueio}
                        onCheckedChange={(checked) => setFormData({ ...formData, autoBloqueio: checked })}
                      />
                    </div>

                    <div className="flex items-center justify-between">
                      <div className="space-y-0.5">
                        <Label>Detecção de Anomalias</Label>
                        <p className="text-sm text-muted-foreground">
                          Identificar padrões incomuns de transações
                        </p>
                      </div>
                      <Switch
                        checked={formData.deteccaoAnomalia}
                        onCheckedChange={(checked) => setFormData({ ...formData, deteccaoAnomalia: checked })}
                      />
                    </div>
                  </div>
                </div>

                <div className="space-y-4 p-4 border rounded-lg">
                  <h3 className="font-semibold">Favorecidos (Opcional)</h3>
                  
                  <div className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="favorecidosPermitidos">Favorecidos Permitidos</Label>
                      <Textarea
                        id="favorecidosPermitidos"
                        placeholder="Lista de CPF/CNPJ permitidos, separados por vírgula"
                        value={formData.favorecidosPermitidos}
                        onChange={(e) => setFormData({ ...formData, favorecidosPermitidos: e.target.value })}
                        rows={2}
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="favorecidosBloqueados">Favorecidos Bloqueados</Label>
                      <Textarea
                        id="favorecidosBloqueados"
                        placeholder="Lista de CPF/CNPJ bloqueados, separados por vírgula"
                        value={formData.favorecidosBloqueados}
                        onChange={(e) => setFormData({ ...formData, favorecidosBloqueados: e.target.value })}
                        rows={2}
                      />
                    </div>
                  </div>
                </div>

                <div className="flex gap-3 pt-4">
                  <Button onClick={handleCriarPolitica} variant="cta" className="flex-1">
                    <Save className="w-4 h-4 mr-2" />
                    Salvar como Rascunho
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="simular" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Simulador de Política</CardTitle>
                <CardDescription>Teste como uma transação seria processada pelas políticas ativas</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid gap-6 md:grid-cols-3">
                  <div className="space-y-2">
                    <Label htmlFor="simConta">Conta</Label>
                    <Select 
                      value={simulacao.conta} 
                      onValueChange={(value) => setSimulacao({ ...simulacao, conta: value })}
                    >
                      <SelectTrigger id="simConta">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="principal">Conta Principal</SelectItem>
                        <SelectItem value="marketing">Conta Marketing</SelectItem>
                        <SelectItem value="operacional">Conta Operacional</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="simValor">Valor da Transação</Label>
                    <Input
                      id="simValor"
                      type="number"
                      placeholder="1000.00"
                      step="0.01"
                      value={simulacao.valor}
                      onChange={(e) => setSimulacao({ ...simulacao, valor: e.target.value })}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="simHorario">Horário</Label>
                    <Input
                      id="simHorario"
                      type="time"
                      value={simulacao.horario}
                      onChange={(e) => setSimulacao({ ...simulacao, horario: e.target.value })}
                    />
                  </div>
                </div>

                <Button onClick={handleSimular} className="w-full" variant="cta">
                  <Play className="w-4 h-4 mr-2" />
                  Executar Simulação
                </Button>

                {simulacao.resultado && (
                  <Card className={
                    simulacao.resultado === "aprovado" 
                      ? "border-green-500/50 bg-green-500/5" 
                      : simulacao.resultado === "aprovacao"
                      ? "border-yellow-500/50 bg-yellow-500/5"
                      : "border-red-500/50 bg-red-500/5"
                  }>
                    <CardContent className="pt-6">
                      <div className="flex items-start gap-4">
                        {simulacao.resultado === "aprovado" && (
                          <CheckCircle className="w-8 h-8 text-green-500 flex-shrink-0" />
                        )}
                        {simulacao.resultado === "aprovacao" && (
                          <AlertTriangle className="w-8 h-8 text-yellow-500 flex-shrink-0" />
                        )}
                        {simulacao.resultado === "bloqueado" && (
                          <XCircle className="w-8 h-8 text-red-500 flex-shrink-0" />
                        )}
                        <div className="flex-1">
                          <h3 className="font-semibold text-lg mb-2">
                            {simulacao.resultado === "aprovado" && "Transação Aprovada"}
                            {simulacao.resultado === "aprovacao" && "Requer Aprovação"}
                            {simulacao.resultado === "bloqueado" && "Transação Bloqueada"}
                          </h3>
                          <p className="text-sm text-muted-foreground mb-4">
                            {simulacao.resultado === "aprovado" && 
                              "A transação está dentro dos limites e regras configuradas."}
                            {simulacao.resultado === "aprovacao" && 
                              "A transação excede limites e será enviada para aprovação manual."}
                            {simulacao.resultado === "bloqueado" && 
                              "A transação viola as políticas configuradas e será bloqueada."}
                          </p>
                          <div className="space-y-2 text-sm">
                            <div className="flex justify-between">
                              <span className="text-muted-foreground">Valor:</span>
                              <span className="font-semibold">R$ {parseFloat(simulacao.valor).toLocaleString('pt-BR', { minimumFractionDigits: 2 })}</span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-muted-foreground">Horário:</span>
                              <span className="font-semibold">{simulacao.horario}</span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-muted-foreground">Conta:</span>
                              <span className="font-semibold capitalize">{simulacao.conta}</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                )}
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </DashboardLayout>
  );
}
