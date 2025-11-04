import { useState } from "react";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Switch } from "@/components/ui/switch";
import { Textarea } from "@/components/ui/textarea";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { 
  Plus, 
  Search, 
  UserPlus, 
  Calendar, 
  CheckCircle2, 
  AlertCircle,
  Edit,
  Trash2,
  Pause,
  Play,
  SkipForward,
  X,
  FileCheck,
  Building2,
  Tag
} from "lucide-react";
import { toast } from "sonner";

// Mock data para favorecidos
const mockFavorecidos = [
  {
    id: "1",
    nome: "Fornecedor ABC Ltda",
    tipo: "cnpj",
    chavePix: "12.345.678/0001-90",
    banco: "Banco do Brasil",
    contaPadrao: "Conta Principal - Corporativo",
    limiteMensal: 50000,
    tags: ["fornecedor", "recorrente"],
    verificado: true,
    dataVerificacao: "2025-01-15",
  },
  {
    id: "2",
    nome: "João Silva",
    tipo: "cpf",
    chavePix: "123.456.789-00",
    banco: "Itaú",
    contaPadrao: "Conta Folha de Pagamento",
    limiteMensal: 15000,
    tags: ["folha"],
    verificado: true,
    dataVerificacao: "2025-01-10",
  },
  {
    id: "3",
    nome: "Receita Federal",
    tipo: "cnpj",
    chavePix: "00.000.000/0001-91",
    banco: "Banco do Brasil",
    contaPadrao: "Conta Tributos",
    limiteMensal: null,
    tags: ["tributo", "governo"],
    verificado: true,
    dataVerificacao: "2025-01-05",
  },
];

// Mock data para agendamentos
const mockAgendamentos = [
  {
    id: "1",
    contaOrigem: "Conta Principal - Corporativo",
    favorecido: "Fornecedor ABC Ltda",
    valor: 12500,
    dataInicio: "2025-02-01",
    frequencia: "mensal",
    proximaExecucao: "2025-02-01",
    politicaAprovacao: "pre-aprovado",
    status: "ativo",
    executado: 3,
    descricao: "Pagamento de fornecedor recorrente",
  },
  {
    id: "2",
    contaOrigem: "Conta Folha de Pagamento",
    favorecido: "João Silva",
    valor: 8500,
    dataInicio: "2025-01-05",
    frequencia: "mensal",
    proximaExecucao: "2025-02-05",
    politicaAprovacao: "por-execucao",
    status: "ativo",
    executado: 1,
    descricao: "Salário mensal",
  },
  {
    id: "3",
    contaOrigem: "Conta Tributos",
    favorecido: "Receita Federal",
    valor: 25000,
    dataInicio: "2025-01-20",
    frequencia: "mensal",
    proximaExecucao: "2025-02-20",
    politicaAprovacao: "pre-aprovado",
    status: "pausado",
    executado: 1,
    descricao: "DARF - Imposto de Renda",
  },
];

const FavorecidosAgenda = () => {
  const [selectedTab, setSelectedTab] = useState("favorecidos");
  const [searchTerm, setSearchTerm] = useState("");

  // Estados do formulário de favorecido
  const [nomeFavorecido, setNomeFavorecido] = useState("");
  const [tipoChave, setTipoChave] = useState("");
  const [chavePix, setChavePix] = useState("");
  const [banco, setBanco] = useState("");
  const [contaPadrao, setContaPadrao] = useState("");
  const [limiteMensal, setLimiteMensal] = useState("");
  const [tagsSelected, setTagsSelected] = useState<string[]>([]);

  // Estados do formulário de agendamento
  const [contaOrigem, setContaOrigem] = useState("");
  const [favorecidoSelecionado, setFavorecidoSelecionado] = useState("");
  const [valorAgendamento, setValorAgendamento] = useState("");
  const [dataInicio, setDataInicio] = useState("");
  const [frequencia, setFrequencia] = useState("");
  const [politicaAprovacao, setPoliticaAprovacao] = useState("");
  const [descricaoAgendamento, setDescricaoAgendamento] = useState("");

  const handleAddFavorecido = () => {
    if (!nomeFavorecido || !tipoChave || !chavePix) {
      toast.error("Preencha os campos obrigatórios");
      return;
    }
    
    toast.success("Favorecido adicionado com sucesso!", {
      description: "Iniciando verificação de titularidade...",
    });

    // Reset form
    setNomeFavorecido("");
    setTipoChave("");
    setChavePix("");
    setBanco("");
    setContaPadrao("");
    setLimiteMensal("");
    setTagsSelected([]);
  };

  const handleCreateAgendamento = () => {
    if (!contaOrigem || !favorecidoSelecionado || !valorAgendamento || !dataInicio || !frequencia) {
      toast.error("Preencha todos os campos obrigatórios");
      return;
    }

    toast.success("Agendamento criado com sucesso!", {
      description: politicaAprovacao === "por-execucao" 
        ? "Aprovação será solicitada a cada execução" 
        : "Pagamento pré-aprovado",
    });

    // Reset form
    setContaOrigem("");
    setFavorecidoSelecionado("");
    setValorAgendamento("");
    setDataInicio("");
    setFrequencia("");
    setPoliticaAprovacao("");
    setDescricaoAgendamento("");
  };

  const handleToggleStatus = (id: string, currentStatus: string) => {
    const newStatus = currentStatus === "ativo" ? "pausado" : "ativo";
    toast.success(
      newStatus === "ativo" ? "Agendamento reativado" : "Agendamento pausado"
    );
  };

  const handleSkipNext = (id: string) => {
    toast.success("Próxima execução será pulada");
  };

  const handleDeleteAgendamento = (id: string) => {
    toast.success("Agendamento cancelado");
  };

  const toggleTag = (tag: string) => {
    setTagsSelected(prev => 
      prev.includes(tag) 
        ? prev.filter(t => t !== tag)
        : [...prev, tag]
    );
  };

  const availableTags = ["fornecedor", "folha", "tributo", "recorrente", "governo"];

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Favorecidos & Agenda</h1>
          <p className="text-muted-foreground mt-2">
            Gerencie favorecidos e pagamentos agendados
          </p>
        </div>

        <Tabs value={selectedTab} onValueChange={setSelectedTab}>
          <TabsList className="grid w-full max-w-md grid-cols-2">
            <TabsTrigger value="favorecidos" className="flex items-center gap-2">
              <UserPlus className="w-4 h-4" />
              Favorecidos
            </TabsTrigger>
            <TabsTrigger value="agenda" className="flex items-center gap-2">
              <Calendar className="w-4 h-4" />
              Agenda
            </TabsTrigger>
          </TabsList>

          {/* TAB: FAVORECIDOS */}
          <TabsContent value="favorecidos" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <UserPlus className="w-5 h-5" />
                  Adicionar Favorecido
                </CardTitle>
                <CardDescription>
                  Cadastre um novo favorecido para PIX e transferências
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="nomeFavorecido">Nome / Razão Social *</Label>
                    <Input
                      id="nomeFavorecido"
                      placeholder="Ex: Fornecedor ABC Ltda"
                      value={nomeFavorecido}
                      onChange={(e) => setNomeFavorecido(e.target.value)}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="tipoChave">Tipo de Chave *</Label>
                    <Select value={tipoChave} onValueChange={setTipoChave}>
                      <SelectTrigger id="tipoChave">
                        <SelectValue placeholder="Selecione o tipo" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="cpf">CPF</SelectItem>
                        <SelectItem value="cnpj">CNPJ</SelectItem>
                        <SelectItem value="email">E-mail</SelectItem>
                        <SelectItem value="telefone">Telefone</SelectItem>
                        <SelectItem value="aleatoria">Chave Aleatória</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="chavePix">Chave PIX / Documento *</Label>
                    <Input
                      id="chavePix"
                      placeholder="Ex: 12.345.678/0001-90"
                      value={chavePix}
                      onChange={(e) => setChavePix(e.target.value)}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="banco">Banco (se aplicável)</Label>
                    <Input
                      id="banco"
                      placeholder="Ex: Banco do Brasil"
                      value={banco}
                      onChange={(e) => setBanco(e.target.value)}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="contaPadrao">Conta Padrão de Débito</Label>
                    <Select value={contaPadrao} onValueChange={setContaPadrao}>
                      <SelectTrigger id="contaPadrao">
                        <SelectValue placeholder="Selecione a conta" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="principal">Conta Principal - Corporativo</SelectItem>
                        <SelectItem value="folha">Conta Folha de Pagamento</SelectItem>
                        <SelectItem value="tributos">Conta Tributos</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="limiteMensal">Limite Mensal (opcional)</Label>
                    <Input
                      id="limiteMensal"
                      type="number"
                      placeholder="Ex: 50000"
                      value={limiteMensal}
                      onChange={(e) => setLimiteMensal(e.target.value)}
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label className="flex items-center gap-2">
                    <Tag className="w-4 h-4" />
                    Tags de Classificação
                  </Label>
                  <div className="flex flex-wrap gap-2">
                    {availableTags.map((tag) => (
                      <Badge
                        key={tag}
                        variant={tagsSelected.includes(tag) ? "default" : "outline"}
                        className="cursor-pointer"
                        onClick={() => toggleTag(tag)}
                      >
                        {tag}
                      </Badge>
                    ))}
                  </div>
                </div>

                <div className="flex items-start gap-2 p-4 rounded-lg bg-muted/50">
                  <FileCheck className="w-5 h-5 text-primary mt-0.5" />
                  <div className="space-y-1">
                    <p className="text-sm font-medium">Verificação de Titularidade</p>
                    <p className="text-xs text-muted-foreground">
                      Após salvar, será realizada a verificação de titularidade e o comprovante será armazenado automaticamente.
                    </p>
                  </div>
                </div>

                <Button onClick={handleAddFavorecido} className="w-full">
                  <Plus className="w-4 h-4 mr-2" />
                  Adicionar Favorecido
                </Button>
              </CardContent>
            </Card>

            {/* Lista de Favorecidos */}
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle>Favorecidos Cadastrados</CardTitle>
                    <CardDescription>
                      {mockFavorecidos.length} favorecidos disponíveis
                    </CardDescription>
                  </div>
                  <div className="relative w-64">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                    <Input
                      placeholder="Buscar favorecido..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="pl-9"
                    />
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="rounded-lg border">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Nome</TableHead>
                        <TableHead>Chave PIX</TableHead>
                        <TableHead>Banco</TableHead>
                        <TableHead>Tags</TableHead>
                        <TableHead>Status</TableHead>
                        <TableHead className="text-right">Ações</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {mockFavorecidos.map((favorecido) => (
                        <TableRow key={favorecido.id}>
                          <TableCell className="font-medium">
                            {favorecido.nome}
                          </TableCell>
                          <TableCell className="font-mono text-sm">
                            {favorecido.chavePix}
                          </TableCell>
                          <TableCell>
                            <div className="flex items-center gap-2">
                              <Building2 className="w-4 h-4 text-muted-foreground" />
                              {favorecido.banco}
                            </div>
                          </TableCell>
                          <TableCell>
                            <div className="flex flex-wrap gap-1">
                              {favorecido.tags.map((tag) => (
                                <Badge key={tag} variant="secondary" className="text-xs">
                                  {tag}
                                </Badge>
                              ))}
                            </div>
                          </TableCell>
                          <TableCell>
                            {favorecido.verificado ? (
                              <Badge variant="default" className="gap-1">
                                <CheckCircle2 className="w-3 h-3" />
                                Verificado
                              </Badge>
                            ) : (
                              <Badge variant="secondary" className="gap-1">
                                <AlertCircle className="w-3 h-3" />
                                Pendente
                              </Badge>
                            )}
                          </TableCell>
                          <TableCell className="text-right">
                            <div className="flex items-center justify-end gap-2">
                              <Button variant="ghost" size="sm">
                                <Edit className="w-4 h-4" />
                              </Button>
                              <Button variant="ghost" size="sm">
                                <Trash2 className="w-4 h-4" />
                              </Button>
                            </div>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* TAB: AGENDA */}
          <TabsContent value="agenda" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Calendar className="w-5 h-5" />
                  Criar Pagamento Agendado
                </CardTitle>
                <CardDescription>
                  Configure pagamentos recorrentes ou únicos
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="contaOrigem">Conta de Origem *</Label>
                    <Select value={contaOrigem} onValueChange={setContaOrigem}>
                      <SelectTrigger id="contaOrigem">
                        <SelectValue placeholder="Selecione a conta" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="principal">Conta Principal - Corporativo</SelectItem>
                        <SelectItem value="folha">Conta Folha de Pagamento</SelectItem>
                        <SelectItem value="tributos">Conta Tributos</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="favorecido">Favorecido *</Label>
                    <Select value={favorecidoSelecionado} onValueChange={setFavorecidoSelecionado}>
                      <SelectTrigger id="favorecido">
                        <SelectValue placeholder="Selecione o favorecido" />
                      </SelectTrigger>
                      <SelectContent>
                        {mockFavorecidos.map((fav) => (
                          <SelectItem key={fav.id} value={fav.id}>
                            {fav.nome}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="valor">Valor (R$) *</Label>
                    <Input
                      id="valor"
                      type="number"
                      placeholder="Ex: 12500.00"
                      value={valorAgendamento}
                      onChange={(e) => setValorAgendamento(e.target.value)}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="dataInicio">Data de Início *</Label>
                    <Input
                      id="dataInicio"
                      type="date"
                      value={dataInicio}
                      onChange={(e) => setDataInicio(e.target.value)}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="frequencia">Frequência *</Label>
                    <Select value={frequencia} onValueChange={setFrequencia}>
                      <SelectTrigger id="frequencia">
                        <SelectValue placeholder="Selecione a frequência" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="unico">Pagamento Único</SelectItem>
                        <SelectItem value="semanal">Semanal</SelectItem>
                        <SelectItem value="quinzenal">Quinzenal</SelectItem>
                        <SelectItem value="mensal">Mensal</SelectItem>
                        <SelectItem value="trimestral">Trimestral</SelectItem>
                        <SelectItem value="semestral">Semestral</SelectItem>
                        <SelectItem value="anual">Anual</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="politica">Política de Aprovação *</Label>
                    <Select value={politicaAprovacao} onValueChange={setPoliticaAprovacao}>
                      <SelectTrigger id="politica">
                        <SelectValue placeholder="Selecione a política" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="pre-aprovado">Pré-aprovado (execução automática)</SelectItem>
                        <SelectItem value="por-execucao">Aprovar a cada execução</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="descricao">Descrição / Observações</Label>
                  <Textarea
                    id="descricao"
                    placeholder="Ex: Pagamento de fornecedor recorrente"
                    value={descricaoAgendamento}
                    onChange={(e) => setDescricaoAgendamento(e.target.value)}
                    rows={3}
                  />
                </div>

                <div className="flex items-start gap-2 p-4 rounded-lg bg-muted/50">
                  <AlertCircle className="w-5 h-5 text-amber-500 mt-0.5" />
                  <div className="space-y-1">
                    <p className="text-sm font-medium">Alertas Automáticos</p>
                    <p className="text-xs text-muted-foreground">
                      Você será notificado sobre saldo insuficiente, conflitos de horário e feriados antes da execução.
                    </p>
                  </div>
                </div>

                <Button onClick={handleCreateAgendamento} className="w-full">
                  <Plus className="w-4 h-4 mr-2" />
                  Criar Agendamento
                </Button>
              </CardContent>
            </Card>

            {/* Lista de Agendamentos */}
            <Card>
              <CardHeader>
                <CardTitle>Pagamentos Agendados</CardTitle>
                <CardDescription>
                  {mockAgendamentos.length} agendamentos cadastrados
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="rounded-lg border">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Favorecido</TableHead>
                        <TableHead>Valor</TableHead>
                        <TableHead>Frequência</TableHead>
                        <TableHead>Próxima Execução</TableHead>
                        <TableHead>Status</TableHead>
                        <TableHead className="text-right">Ações</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {mockAgendamentos.map((agendamento) => (
                        <TableRow key={agendamento.id}>
                          <TableCell>
                            <div>
                              <p className="font-medium">{agendamento.favorecido}</p>
                              <p className="text-xs text-muted-foreground">
                                {agendamento.contaOrigem}
                              </p>
                            </div>
                          </TableCell>
                          <TableCell className="font-mono font-semibold">
                            R$ {agendamento.valor.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                          </TableCell>
                          <TableCell className="capitalize">
                            {agendamento.frequencia}
                          </TableCell>
                          <TableCell>
                            <div>
                              <p className="text-sm">{agendamento.proximaExecucao}</p>
                              <p className="text-xs text-muted-foreground">
                                {agendamento.executado}x executado
                              </p>
                            </div>
                          </TableCell>
                          <TableCell>
                            {agendamento.status === "ativo" ? (
                              <Badge variant="default" className="gap-1">
                                <Play className="w-3 h-3" />
                                Ativo
                              </Badge>
                            ) : (
                              <Badge variant="secondary" className="gap-1">
                                <Pause className="w-3 h-3" />
                                Pausado
                              </Badge>
                            )}
                          </TableCell>
                          <TableCell className="text-right">
                            <div className="flex items-center justify-end gap-1">
                              <Button
                                variant="ghost"
                                size="sm"
                                onClick={() => handleToggleStatus(agendamento.id, agendamento.status)}
                              >
                                {agendamento.status === "ativo" ? (
                                  <Pause className="w-4 h-4" />
                                ) : (
                                  <Play className="w-4 h-4" />
                                )}
                              </Button>
                              <Button
                                variant="ghost"
                                size="sm"
                                onClick={() => handleSkipNext(agendamento.id)}
                              >
                                <SkipForward className="w-4 h-4" />
                              </Button>
                              <Button variant="ghost" size="sm">
                                <Edit className="w-4 h-4" />
                              </Button>
                              <Button
                                variant="ghost"
                                size="sm"
                                onClick={() => handleDeleteAgendamento(agendamento.id)}
                              >
                                <X className="w-4 h-4" />
                              </Button>
                            </div>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </DashboardLayout>
  );
};

export default FavorecidosAgenda;
