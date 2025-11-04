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
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Textarea } from "@/components/ui/textarea";
import { 
  UserPlus, 
  Calendar, 
  Edit, 
  Trash2, 
  Pause, 
  Play, 
  SkipForward, 
  CheckCircle2, 
  AlertTriangle,
  FileText,
  Tag,
  Building2,
  CreditCard,
  Clock,
  RefreshCw
} from "lucide-react";
import { toast } from "sonner";
import { Switch } from "@/components/ui/switch";

const mockFavorecidos = [
  {
    id: "1",
    name: "Fornecedor XYZ Ltda",
    pixKey: "12.345.678/0001-90",
    keyType: "CNPJ",
    bank: "Banco do Brasil",
    tags: ["fornecedor", "marketing"],
    verified: true,
    defaultAccount: "Conta Marketing",
    monthlyLimit: 50000,
    createdAt: "2024-01-10"
  },
  {
    id: "2",
    name: "João Silva",
    pixKey: "123.456.789-00",
    keyType: "CPF",
    bank: "Itaú",
    tags: ["folha", "funcionario"],
    verified: true,
    defaultAccount: "Conta Principal",
    monthlyLimit: 15000,
    createdAt: "2024-01-08"
  },
  {
    id: "3",
    name: "Receita Federal",
    pixKey: "receita@gov.br",
    keyType: "Email",
    bank: "Banco do Brasil",
    tags: ["tributo", "governo"],
    verified: true,
    defaultAccount: "Conta Principal",
    monthlyLimit: 100000,
    createdAt: "2024-01-05"
  }
];

const mockAgendamentos = [
  {
    id: "1",
    favorecido: "Fornecedor XYZ Ltda",
    accountFrom: "Conta Marketing",
    amount: 5000,
    nextDate: "2024-01-20",
    frequency: "Mensal",
    status: "active",
    requiresApproval: "Pré-aprovado",
    createdAt: "2024-01-10",
    executionCount: 3,
    totalPaid: 15000
  },
  {
    id: "2",
    favorecido: "João Silva",
    accountFrom: "Conta Principal",
    amount: 8500,
    nextDate: "2024-01-25",
    frequency: "Mensal",
    status: "active",
    requiresApproval: "A cada execução",
    createdAt: "2024-01-08",
    executionCount: 12,
    totalPaid: 102000
  },
  {
    id: "3",
    favorecido: "Receita Federal",
    accountFrom: "Conta Principal",
    amount: 12000,
    nextDate: "2024-01-15",
    frequency: "Mensal",
    status: "paused",
    requiresApproval: "Pré-aprovado",
    createdAt: "2024-01-05",
    executionCount: 8,
    totalPaid: 96000
  }
];

export default function FavorecidosAgenda() {
  const [isAddFavoritoOpen, setIsAddFavoritoOpen] = useState(false);
  const [isAddAgendaOpen, setIsAddAgendaOpen] = useState(false);
  const [activeTab, setActiveTab] = useState("favorecidos");

  const [newFavorecido, setNewFavorecido] = useState({
    name: "",
    pixKey: "",
    keyType: "cpf",
    bank: "",
    tags: [] as string[],
    defaultAccount: "",
    monthlyLimit: ""
  });

  const [newAgendamento, setNewAgendamento] = useState({
    favorecido: "",
    accountFrom: "",
    amount: "",
    startDate: "",
    frequency: "mensal",
    requiresApproval: "pre-approved"
  });

  const handleAddFavorecido = () => {
    if (!newFavorecido.name || !newFavorecido.pixKey) {
      toast.error("Preencha nome e chave PIX");
      return;
    }
    toast.success("Favorecido adicionado com sucesso");
    setIsAddFavoritoOpen(false);
    setNewFavorecido({
      name: "",
      pixKey: "",
      keyType: "cpf",
      bank: "",
      tags: [],
      defaultAccount: "",
      monthlyLimit: ""
    });
  };

  const handleAddAgendamento = () => {
    if (!newAgendamento.favorecido || !newAgendamento.amount || !newAgendamento.startDate) {
      toast.error("Preencha todos os campos obrigatórios");
      return;
    }
    toast.success("Agendamento criado com sucesso");
    setIsAddAgendaOpen(false);
    setNewAgendamento({
      favorecido: "",
      accountFrom: "",
      amount: "",
      startDate: "",
      frequency: "mensal",
      requiresApproval: "pre-approved"
    });
  };

  const handlePauseAgenda = (id: string) => {
    toast.info("Agendamento pausado");
  };

  const handleResumeAgenda = (id: string) => {
    toast.success("Agendamento reativado");
  };

  const handleSkipNext = (id: string) => {
    toast.info("Próxima execução pulada");
  };

  const handleDeleteAgenda = (id: string) => {
    toast.error("Agendamento cancelado");
  };

  const getStatusBadge = (status: string) => {
    return status === "active" ? (
      <Badge variant="default" className="gap-1">
        <Play className="w-3 h-3" />
        Ativo
      </Badge>
    ) : (
      <Badge variant="secondary" className="gap-1">
        <Pause className="w-3 h-3" />
        Pausado
      </Badge>
    );
  };

  return (
    <DashboardLayout>
      <div className="p-6 lg:p-8 space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-foreground mb-2">Favorecidos & Agenda</h1>
          <p className="text-muted-foreground">Gerencie beneficiários e pagamentos agendados/recorrentes</p>
        </div>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-4">
          <TabsList className="bg-muted">
            <TabsTrigger value="favorecidos">
              <UserPlus className="w-4 h-4 mr-2" />
              Favorecidos
            </TabsTrigger>
            <TabsTrigger value="agenda">
              <Calendar className="w-4 h-4 mr-2" />
              Agenda
            </TabsTrigger>
          </TabsList>

          {/* Favorecidos Tab */}
          <TabsContent value="favorecidos" className="space-y-4">
            <div className="flex justify-between items-center">
              <p className="text-sm text-muted-foreground">
                {mockFavorecidos.length} favorecidos cadastrados
              </p>
              <Dialog open={isAddFavoritoOpen} onOpenChange={setIsAddFavoritoOpen}>
                <DialogTrigger asChild>
                  <Button>
                    <UserPlus className="w-4 h-4 mr-2" />
                    Adicionar favorecido
                  </Button>
                </DialogTrigger>
                <DialogContent className="sm:max-w-[500px]">
                  <DialogHeader>
                    <DialogTitle>Novo Favorecido</DialogTitle>
                    <DialogDescription>
                      Adicione um novo beneficiário para pagamentos PIX e agendamentos
                    </DialogDescription>
                  </DialogHeader>

                  <div className="space-y-4 py-4">
                    <div className="space-y-2">
                      <Label htmlFor="fav-name">
                        Nome do favorecido <span className="text-destructive">*</span>
                      </Label>
                      <Input
                        id="fav-name"
                        placeholder="Ex: Fornecedor ABC Ltda"
                        value={newFavorecido.name}
                        onChange={(e) => setNewFavorecido({...newFavorecido, name: e.target.value})}
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="key-type">Tipo de chave</Label>
                        <Select
                          value={newFavorecido.keyType}
                          onValueChange={(v) => setNewFavorecido({...newFavorecido, keyType: v})}
                        >
                          <SelectTrigger id="key-type">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="cpf">CPF</SelectItem>
                            <SelectItem value="cnpj">CNPJ</SelectItem>
                            <SelectItem value="email">Email</SelectItem>
                            <SelectItem value="telefone">Telefone</SelectItem>
                            <SelectItem value="chave-aleatoria">Chave Aleatória</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="pix-key">
                          Chave PIX <span className="text-destructive">*</span>
                        </Label>
                        <Input
                          id="pix-key"
                          placeholder="Digite a chave PIX"
                          value={newFavorecido.pixKey}
                          onChange={(e) => setNewFavorecido({...newFavorecido, pixKey: e.target.value})}
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="fav-bank">Banco</Label>
                      <Select
                        value={newFavorecido.bank}
                        onValueChange={(v) => setNewFavorecido({...newFavorecido, bank: v})}
                      >
                        <SelectTrigger id="fav-bank">
                          <SelectValue placeholder="Selecione o banco" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="bb">Banco do Brasil</SelectItem>
                          <SelectItem value="itau">Itaú</SelectItem>
                          <SelectItem value="bradesco">Bradesco</SelectItem>
                          <SelectItem value="santander">Santander</SelectItem>
                          <SelectItem value="caixa">Caixa Econômica</SelectItem>
                          <SelectItem value="nubank">Nubank</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="default-account">Conta padrão de débito</Label>
                      <Select
                        value={newFavorecido.defaultAccount}
                        onValueChange={(v) => setNewFavorecido({...newFavorecido, defaultAccount: v})}
                      >
                        <SelectTrigger id="default-account">
                          <SelectValue placeholder="Selecione a conta" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="principal">Conta Principal</SelectItem>
                          <SelectItem value="marketing">Conta Marketing</SelectItem>
                          <SelectItem value="operacional">Conta Operacional</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="monthly-limit">Limite mensal (opcional)</Label>
                      <Input
                        id="monthly-limit"
                        type="number"
                        placeholder="R$ 0,00"
                        value={newFavorecido.monthlyLimit}
                        onChange={(e) => setNewFavorecido({...newFavorecido, monthlyLimit: e.target.value})}
                      />
                      <p className="text-xs text-muted-foreground">
                        Limite máximo de pagamentos por mês para este favorecido
                      </p>
                    </div>

                    <div className="space-y-2">
                      <Label>Tags de classificação</Label>
                      <div className="flex flex-wrap gap-2">
                        {["fornecedor", "folha", "tributo", "consultoria", "marketing"].map((tag) => (
                          <Badge
                            key={tag}
                            variant={newFavorecido.tags.includes(tag) ? "default" : "outline"}
                            className="cursor-pointer"
                            onClick={() => {
                              const tags = newFavorecido.tags.includes(tag)
                                ? newFavorecido.tags.filter(t => t !== tag)
                                : [...newFavorecido.tags, tag];
                              setNewFavorecido({...newFavorecido, tags});
                            }}
                          >
                            <Tag className="w-3 h-3 mr-1" />
                            {tag}
                          </Badge>
                        ))}
                      </div>
                    </div>

                    <Card className="bg-accent border-border">
                      <CardContent className="py-3">
                        <div className="flex items-start gap-2">
                          <AlertTriangle className="w-4 h-4 text-warning mt-0.5" />
                          <div className="text-xs text-muted-foreground">
                            <strong>Verificação de titularidade:</strong> Após salvar, será feita uma consulta
                            automática para verificar o titular da chave PIX. O comprovante será armazenado.
                          </div>
                        </div>
                      </CardContent>
                    </Card>

                    <div className="flex gap-3">
                      <Button variant="outline" className="flex-1" onClick={() => setIsAddFavoritoOpen(false)}>
                        Cancelar
                      </Button>
                      <Button className="flex-1" onClick={handleAddFavorecido}>
                        Salvar favorecido
                      </Button>
                    </div>
                  </div>
                </DialogContent>
              </Dialog>
            </div>

            <Card className="bg-card border-border">
              <CardContent className="p-0">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Favorecido</TableHead>
                      <TableHead>Chave PIX</TableHead>
                      <TableHead>Banco</TableHead>
                      <TableHead>Tags</TableHead>
                      <TableHead>Conta padrão</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead className="w-24">Ações</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {mockFavorecidos.map((fav) => (
                      <TableRow key={fav.id}>
                        <TableCell>
                          <div className="font-medium">{fav.name}</div>
                          <div className="text-xs text-muted-foreground">Desde {fav.createdAt}</div>
                        </TableCell>
                        <TableCell>
                          <div className="font-mono text-sm">{fav.pixKey}</div>
                          <Badge variant="outline" className="mt-1">
                            {fav.keyType}
                          </Badge>
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center gap-2">
                            <Building2 className="w-4 h-4 text-muted-foreground" />
                            {fav.bank}
                          </div>
                        </TableCell>
                        <TableCell>
                          <div className="flex flex-wrap gap-1">
                            {fav.tags.map((tag) => (
                              <Badge key={tag} variant="secondary" className="text-xs">
                                {tag}
                              </Badge>
                            ))}
                          </div>
                        </TableCell>
                        <TableCell className="text-sm">{fav.defaultAccount}</TableCell>
                        <TableCell>
                          {fav.verified ? (
                            <Badge variant="default" className="gap-1">
                              <CheckCircle2 className="w-3 h-3" />
                              Verificado
                            </Badge>
                          ) : (
                            <Badge variant="secondary" className="gap-1">
                              <Clock className="w-3 h-3" />
                              Pendente
                            </Badge>
                          )}
                        </TableCell>
                        <TableCell>
                          <div className="flex gap-1">
                            <Button variant="ghost" size="icon">
                              <Edit className="w-4 h-4" />
                            </Button>
                            <Button variant="ghost" size="icon">
                              <Trash2 className="w-4 h-4" />
                            </Button>
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Agenda Tab */}
          <TabsContent value="agenda" className="space-y-4">
            <div className="flex justify-between items-center">
              <p className="text-sm text-muted-foreground">
                {mockAgendamentos.length} agendamentos ativos
              </p>
              <Dialog open={isAddAgendaOpen} onOpenChange={setIsAddAgendaOpen}>
                <DialogTrigger asChild>
                  <Button>
                    <Calendar className="w-4 h-4 mr-2" />
                    Criar agendamento
                  </Button>
                </DialogTrigger>
                <DialogContent className="sm:max-w-[500px]">
                  <DialogHeader>
                    <DialogTitle>Novo Agendamento</DialogTitle>
                    <DialogDescription>
                      Configure um pagamento recorrente ou agendado
                    </DialogDescription>
                  </DialogHeader>

                  <div className="space-y-4 py-4">
                    <div className="space-y-2">
                      <Label htmlFor="agenda-fav">
                        Favorecido <span className="text-destructive">*</span>
                      </Label>
                      <Select
                        value={newAgendamento.favorecido}
                        onValueChange={(v) => setNewAgendamento({...newAgendamento, favorecido: v})}
                      >
                        <SelectTrigger id="agenda-fav">
                          <SelectValue placeholder="Selecione o favorecido" />
                        </SelectTrigger>
                        <SelectContent>
                          {mockFavorecidos.map((fav) => (
                            <SelectItem key={fav.id} value={fav.id}>
                              {fav.name}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="agenda-account">
                        Conta de origem <span className="text-destructive">*</span>
                      </Label>
                      <Select
                        value={newAgendamento.accountFrom}
                        onValueChange={(v) => setNewAgendamento({...newAgendamento, accountFrom: v})}
                      >
                        <SelectTrigger id="agenda-account">
                          <SelectValue placeholder="Selecione a conta" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="principal">Conta Principal</SelectItem>
                          <SelectItem value="marketing">Conta Marketing</SelectItem>
                          <SelectItem value="operacional">Conta Operacional</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="agenda-amount">
                        Valor <span className="text-destructive">*</span>
                      </Label>
                      <Input
                        id="agenda-amount"
                        type="number"
                        placeholder="R$ 0,00"
                        value={newAgendamento.amount}
                        onChange={(e) => setNewAgendamento({...newAgendamento, amount: e.target.value})}
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="start-date">
                          Data inicial <span className="text-destructive">*</span>
                        </Label>
                        <Input
                          id="start-date"
                          type="date"
                          value={newAgendamento.startDate}
                          onChange={(e) => setNewAgendamento({...newAgendamento, startDate: e.target.value})}
                        />
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="frequency">Frequência</Label>
                        <Select
                          value={newAgendamento.frequency}
                          onValueChange={(v) => setNewAgendamento({...newAgendamento, frequency: v})}
                        >
                          <SelectTrigger id="frequency">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="unica">Única vez</SelectItem>
                            <SelectItem value="semanal">Semanal</SelectItem>
                            <SelectItem value="quinzenal">Quinzenal</SelectItem>
                            <SelectItem value="mensal">Mensal</SelectItem>
                            <SelectItem value="trimestral">Trimestral</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="approval-policy">Política de aprovação</Label>
                      <Select
                        value={newAgendamento.requiresApproval}
                        onValueChange={(v) => setNewAgendamento({...newAgendamento, requiresApproval: v})}
                      >
                        <SelectTrigger id="approval-policy">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="pre-approved">Pré-aprovado (não requer aprovação)</SelectItem>
                          <SelectItem value="each-execution">Requer aprovação a cada execução</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <Card className="bg-warning/10 border-warning">
                      <CardContent className="py-3">
                        <div className="flex items-start gap-2">
                          <AlertTriangle className="w-4 h-4 text-warning mt-0.5" />
                          <div className="text-xs">
                            <strong>Alertas automáticos:</strong> Você receberá notificações em caso de saldo
                            insuficiente, conflitos de horário ou execução em feriados.
                          </div>
                        </div>
                      </CardContent>
                    </Card>

                    <div className="flex gap-3">
                      <Button variant="outline" className="flex-1" onClick={() => setIsAddAgendaOpen(false)}>
                        Cancelar
                      </Button>
                      <Button className="flex-1" onClick={handleAddAgendamento}>
                        Criar agendamento
                      </Button>
                    </div>
                  </div>
                </DialogContent>
              </Dialog>
            </div>

            <Card className="bg-card border-border">
              <CardContent className="p-0">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Favorecido</TableHead>
                      <TableHead>Conta origem</TableHead>
                      <TableHead className="text-right">Valor</TableHead>
                      <TableHead>Próxima execução</TableHead>
                      <TableHead>Frequência</TableHead>
                      <TableHead>Aprovação</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead className="w-32">Ações</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {mockAgendamentos.map((agenda) => (
                      <TableRow key={agenda.id}>
                        <TableCell>
                          <div className="font-medium">{agenda.favorecido}</div>
                          <div className="text-xs text-muted-foreground">
                            {agenda.executionCount}x executado • R$ {agenda.totalPaid.toLocaleString("pt-BR")} total
                          </div>
                        </TableCell>
                        <TableCell className="text-sm">{agenda.accountFrom}</TableCell>
                        <TableCell className="text-right font-medium">
                          R$ {agenda.amount.toLocaleString("pt-BR")}
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center gap-1">
                            <Clock className="w-4 h-4 text-muted-foreground" />
                            {agenda.nextDate}
                          </div>
                        </TableCell>
                        <TableCell>
                          <Badge variant="outline">
                            <RefreshCw className="w-3 h-3 mr-1" />
                            {agenda.frequency}
                          </Badge>
                        </TableCell>
                        <TableCell className="text-xs">{agenda.requiresApproval}</TableCell>
                        <TableCell>{getStatusBadge(agenda.status)}</TableCell>
                        <TableCell>
                          <div className="flex gap-1">
                            {agenda.status === "active" ? (
                              <Button
                                variant="ghost"
                                size="icon"
                                onClick={() => handlePauseAgenda(agenda.id)}
                                title="Pausar"
                              >
                                <Pause className="w-4 h-4" />
                              </Button>
                            ) : (
                              <Button
                                variant="ghost"
                                size="icon"
                                onClick={() => handleResumeAgenda(agenda.id)}
                                title="Retomar"
                              >
                                <Play className="w-4 h-4" />
                              </Button>
                            )}
                            <Button
                              variant="ghost"
                              size="icon"
                              onClick={() => handleSkipNext(agenda.id)}
                              title="Pular próxima"
                            >
                              <SkipForward className="w-4 h-4" />
                            </Button>
                            <Button variant="ghost" size="icon" title="Editar">
                              <Edit className="w-4 h-4" />
                            </Button>
                            <Button
                              variant="ghost"
                              size="icon"
                              onClick={() => handleDeleteAgenda(agenda.id)}
                              title="Cancelar"
                            >
                              <Trash2 className="w-4 h-4" />
                            </Button>
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </DashboardLayout>
  );
}
