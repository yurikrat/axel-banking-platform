import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Textarea } from "@/components/ui/textarea";
import { CalendarIcon, FileText, Mail, Eye, EyeOff, Download, Send, X, FileCheck2, Copy } from "lucide-react";
import { useState } from "react";
import { Badge } from "@/components/ui/badge";
import { format } from "date-fns";
import { ptBR } from "date-fns/locale";
import { cn } from "@/lib/utils";

const GatewayRelatorios = () => {
  const [hideValues, setHideValues] = useState(false);
  const [activeTab, setActiveTab] = useState("extratos");
  
  // Extrato Modal
  const [showExtratoModal, setShowExtratoModal] = useState(false);
  const [extratoAccount, setExtratoAccount] = useState("principal");
  const [extratoPeriod, setExtratoPeriod] = useState("mes");
  const [extratoMonth, setExtratoMonth] = useState("01");
  const [extratoYear, setExtratoYear] = useState("2025");
  const [extratoScope, setExtratoScope] = useState("ambos");
  const [extratoDetail, setExtratoDetail] = useState("consolidado");
  const [extratoFormat, setExtratoFormat] = useState("pdf");
  const [dateFrom, setDateFrom] = useState<Date>();
  const [dateTo, setDateTo] = useState<Date>();
  
  // Carta Modal - Multi-step
  const [showCartaModal, setShowCartaModal] = useState(false);
  const [cartaStep, setCartaStep] = useState(1);
  const [cartaAccount, setCartaAccount] = useState("principal");
  const [cartaDate, setCartaDate] = useState<Date>();
  const [cartaDestOrg, setCartaDestOrg] = useState("");
  const [cartaDestEmail, setCartaDestEmail] = useState("");
  const [cartaSignatory, setCartaSignatory] = useState("");
  
  // Mock data
  const mockExtratos = [
    { id: "EXT001", data: "2025-01-15 10:30", tipo: "Resumo de saldos", contas: "Principal", periodo: "Dez/2024", formato: "PDF", status: "Pronto" },
    { id: "EXT002", data: "2025-01-10 14:22", tipo: "Resumo de saldos", contas: "Marketing", periodo: "Nov/2024", formato: "XLSX", status: "Pronto" },
    { id: "EXT003", data: "2025-01-08 09:15", tipo: "Resumo de saldos", contas: "Todas", periodo: "Q4/2024", formato: "PDF", status: "Processando" },
  ];

  const mockCartas = [
    { id: "CRT001", data: "2025-01-12 16:45", contas: "Principal", corte: "31/12/2024", destinatario: "Auditoria XYZ", status: "Enviada" },
    { id: "CRT002", data: "2024-12-20 11:30", contas: "Marketing", corte: "30/11/2024", destinatario: "Contabilidade ABC", status: "Entregue" },
  ];

  const handleGerarExtrato = () => {
    console.log("Gerando extrato...");
    setShowExtratoModal(false);
  };

  const handleNextCartaStep = () => {
    if (cartaStep < 4) setCartaStep(cartaStep + 1);
  };

  const handlePrevCartaStep = () => {
    if (cartaStep > 1) setCartaStep(cartaStep - 1);
  };

  const handleGerarCarta = () => {
    console.log("Gerando carta...");
    setShowCartaModal(false);
    setCartaStep(1);
  };

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">Relatórios Financeiros</h1>
            <p className="text-muted-foreground">Gere extratos e cartas de circularização</p>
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

        {/* Global Filters */}
        <Card>
          <CardContent className="pt-6">
            <div className="flex gap-4">
              <div className="flex-1">
                <Label>Conta Virtual</Label>
                <Select defaultValue="todas">
                  <SelectTrigger className="mt-2">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="todas">Todas as contas</SelectItem>
                    <SelectItem value="principal">Conta Principal</SelectItem>
                    <SelectItem value="marketing">Marketing</SelectItem>
                    <SelectItem value="financeiro">Financeiro</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="flex-1">
                <Label>Período de exibição</Label>
                <Select defaultValue="30dias">
                  <SelectTrigger className="mt-2">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="7dias">Últimos 7 dias</SelectItem>
                    <SelectItem value="30dias">Últimos 30 dias</SelectItem>
                    <SelectItem value="90dias">Últimos 90 dias</SelectItem>
                    <SelectItem value="365dias">Último ano</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="extratos">Extratos</TabsTrigger>
            <TabsTrigger value="cartas">Carta de Circularização</TabsTrigger>
          </TabsList>

          {/* 4.1 - Extratos */}
          <TabsContent value="extratos" className="space-y-6">
            {/* Cards para gerar */}
            <div className="grid gap-4 md:grid-cols-2">
              <Card className="cursor-pointer hover:border-primary transition-colors" onClick={() => setShowExtratoModal(true)}>
                <CardHeader>
                  <div className="flex items-center gap-4">
                    <div className="p-3 rounded-lg bg-primary/10">
                      <FileText className="h-8 w-8 text-primary" />
                    </div>
                    <div>
                      <CardTitle>Resumo de saldos e movimentações</CardTitle>
                      <CardDescription className="mt-1">
                        Gere relatórios oficiais de saldos e transações
                      </CardDescription>
                    </div>
                  </div>
                </CardHeader>
              </Card>
            </div>

            {/* Histórico de relatórios */}
            <Card>
              <CardHeader>
                <CardTitle>Histórico de Relatórios</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {mockExtratos.map((extrato) => (
                    <div key={extrato.id} className="flex items-center justify-between p-4 border rounded-lg hover:bg-accent/50 transition-colors">
                      <div className="space-y-1">
                        <div className="flex items-center gap-2">
                          <span className="font-medium">{extrato.id}</span>
                          <Badge variant="outline">{extrato.tipo}</Badge>
                        </div>
                        <p className="text-sm text-muted-foreground">
                          {extrato.data} • {extrato.contas} • {extrato.periodo}
                        </p>
                      </div>
                      <div className="flex items-center gap-3">
                        <Badge variant={extrato.status === "Pronto" ? "default" : "secondary"}>
                          {extrato.status}
                        </Badge>
                        <Badge variant="outline">{extrato.formato}</Badge>
                        {extrato.status === "Pronto" && (
                          <div className="flex gap-2">
                            <Button size="sm" variant="ghost">
                              <Download className="h-4 w-4" />
                            </Button>
                            <Button size="sm" variant="ghost">
                              <Send className="h-4 w-4" />
                            </Button>
                          </div>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* 4.2 - Carta de Circularização */}
          <TabsContent value="cartas" className="space-y-6">
            {/* Card para gerar */}
            <div className="grid gap-4 md:grid-cols-2">
              <Card className="cursor-pointer hover:border-primary transition-colors" onClick={() => setShowCartaModal(true)}>
                <CardHeader>
                  <div className="flex items-center gap-4">
                    <div className="p-3 rounded-lg bg-primary/10">
                      <FileCheck2 className="h-8 w-8 text-primary" />
                    </div>
                    <div>
                      <CardTitle>Carta de circularização</CardTitle>
                      <CardDescription className="mt-1">
                        Gere cartas oficiais para auditoria e contrapartes
                      </CardDescription>
                    </div>
                  </div>
                </CardHeader>
              </Card>
            </div>

            {/* Histórico de cartas */}
            <Card>
              <CardHeader>
                <CardTitle>Histórico de Cartas</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {mockCartas.map((carta) => (
                    <div key={carta.id} className="flex items-center justify-between p-4 border rounded-lg hover:bg-accent/50 transition-colors">
                      <div className="space-y-1">
                        <div className="flex items-center gap-2">
                          <span className="font-medium">{carta.id}</span>
                          <Badge variant="outline">Circularização</Badge>
                        </div>
                        <p className="text-sm text-muted-foreground">
                          {carta.data} • {carta.contas} • Corte: {carta.corte}
                        </p>
                        <p className="text-sm text-muted-foreground">
                          Destinatário: {carta.destinatario}
                        </p>
                      </div>
                      <div className="flex items-center gap-3">
                        <Badge variant={carta.status === "Entregue" ? "default" : "secondary"}>
                          {carta.status}
                        </Badge>
                        <div className="flex gap-2">
                          <Button size="sm" variant="ghost">
                            <Eye className="h-4 w-4" />
                          </Button>
                          <Button size="sm" variant="ghost">
                            <Send className="h-4 w-4" />
                          </Button>
                          <Button size="sm" variant="ghost">
                            <Copy className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>

        {/* Modal Gerar Extrato */}
        <Dialog open={showExtratoModal} onOpenChange={setShowExtratoModal}>
          <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>Gerar resumo de saldos e movimentações</DialogTitle>
              <DialogDescription>
                Configure os parâmetros do relatório financeiro
              </DialogDescription>
            </DialogHeader>

            <div className="space-y-6 py-4">
              {/* Conta virtual */}
              <div>
                <Label>Conta virtual</Label>
                <Select value={extratoAccount} onValueChange={setExtratoAccount}>
                  <SelectTrigger className="mt-2">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="principal">Principal</SelectItem>
                    <SelectItem value="marketing">Marketing</SelectItem>
                    <SelectItem value="financeiro">Financeiro</SelectItem>
                    <SelectItem value="multiplas">Selecionar múltiplas</SelectItem>
                  </SelectContent>
                </Select>
                <div className="flex items-center space-x-2 mt-2">
                  <Checkbox id="agrupar" />
                  <label htmlFor="agrupar" className="text-sm cursor-pointer">
                    Agrupar por conta
                  </label>
                </div>
              </div>

              {/* Período de análise */}
              <div>
                <Label>Período de análise</Label>
                <Select value={extratoPeriod} onValueChange={setExtratoPeriod}>
                  <SelectTrigger className="mt-2">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="dia">Dia</SelectItem>
                    <SelectItem value="semana">Semana</SelectItem>
                    <SelectItem value="mes">Mês</SelectItem>
                    <SelectItem value="trimestre">Trimestre</SelectItem>
                    <SelectItem value="ano">Ano</SelectItem>
                    <SelectItem value="custom">Personalizado</SelectItem>
                  </SelectContent>
                </Select>

                {extratoPeriod === "mes" && (
                  <div className="grid grid-cols-2 gap-3 mt-3">
                    <div>
                      <Label className="text-sm">Mês</Label>
                      <Select value={extratoMonth} onValueChange={setExtratoMonth}>
                        <SelectTrigger className="mt-1">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="01">Janeiro</SelectItem>
                          <SelectItem value="02">Fevereiro</SelectItem>
                          <SelectItem value="03">Março</SelectItem>
                          <SelectItem value="12">Dezembro</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div>
                      <Label className="text-sm">Ano</Label>
                      <Select value={extratoYear} onValueChange={setExtratoYear}>
                        <SelectTrigger className="mt-1">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="2025">2025</SelectItem>
                          <SelectItem value="2024">2024</SelectItem>
                          <SelectItem value="2023">2023</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                )}

                {extratoPeriod === "custom" && (
                  <div className="grid grid-cols-2 gap-3 mt-3">
                    <div>
                      <Label className="text-sm">Data inicial</Label>
                      <Popover>
                        <PopoverTrigger asChild>
                          <Button variant="outline" className="w-full mt-1 justify-start">
                            <CalendarIcon className="mr-2 h-4 w-4" />
                            {dateFrom ? format(dateFrom, "dd/MM/yyyy", { locale: ptBR }) : "Selecionar"}
                          </Button>
                        </PopoverTrigger>
                        <PopoverContent className="w-auto p-0">
                          <Calendar mode="single" selected={dateFrom} onSelect={setDateFrom} initialFocus />
                        </PopoverContent>
                      </Popover>
                    </div>
                    <div>
                      <Label className="text-sm">Data final</Label>
                      <Popover>
                        <PopoverTrigger asChild>
                          <Button variant="outline" className="w-full mt-1 justify-start">
                            <CalendarIcon className="mr-2 h-4 w-4" />
                            {dateTo ? format(dateTo, "dd/MM/yyyy", { locale: ptBR }) : "Selecionar"}
                          </Button>
                        </PopoverTrigger>
                        <PopoverContent className="w-auto p-0">
                          <Calendar mode="single" selected={dateTo} onSelect={setDateTo} initialFocus />
                        </PopoverContent>
                      </Popover>
                    </div>
                  </div>
                )}
              </div>

              {/* Escopo e Detalhe */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label>Escopo de movimentos</Label>
                  <RadioGroup value={extratoScope} onValueChange={setExtratoScope} className="mt-2">
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="entradas" id="entradas" />
                      <Label htmlFor="entradas" className="cursor-pointer">Entradas</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="saidas" id="saidas" />
                      <Label htmlFor="saidas" className="cursor-pointer">Saídas</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="ambos" id="ambos" />
                      <Label htmlFor="ambos" className="cursor-pointer">Ambos</Label>
                    </div>
                  </RadioGroup>
                </div>

                <div>
                  <Label>Nível de detalhe</Label>
                  <RadioGroup value={extratoDetail} onValueChange={setExtratoDetail} className="mt-2">
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="consolidado" id="consolidado" />
                      <Label htmlFor="consolidado" className="cursor-pointer">Consolidado</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="detalhado" id="detalhado" />
                      <Label htmlFor="detalhado" className="cursor-pointer">Detalhado</Label>
                    </div>
                  </RadioGroup>
                </div>
              </div>

              {/* Incluir */}
              <div>
                <Label>Incluir</Label>
                <div className="space-y-2 mt-2">
                  <div className="flex items-center space-x-2">
                    <Checkbox id="tarifas" />
                    <label htmlFor="tarifas" className="text-sm cursor-pointer">Tarifas</label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Checkbox id="ajustes" />
                    <label htmlFor="ajustes" className="text-sm cursor-pointer">Ajustes</label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Checkbox id="liquidacoes" />
                    <label htmlFor="liquidacoes" className="text-sm cursor-pointer">Liquidações pendentes</label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Checkbox id="conciliacao" />
                    <label htmlFor="conciliacao" className="text-sm cursor-pointer">Status de conciliação</label>
                  </div>
                </div>
              </div>

              {/* Formato e Idioma */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label>Formato</Label>
                  <Select value={extratoFormat} onValueChange={setExtratoFormat}>
                    <SelectTrigger className="mt-2">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="pdf">PDF (assinado)</SelectItem>
                      <SelectItem value="csv">CSV</SelectItem>
                      <SelectItem value="xlsx">XLSX</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label>Idioma</Label>
                  <Select defaultValue="pt-BR">
                    <SelectTrigger className="mt-2">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="pt-BR">pt-BR</SelectItem>
                      <SelectItem value="en-US">en-US</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              {/* Segurança */}
              <div>
                <Label>Segurança</Label>
                <div className="space-y-2 mt-2">
                  <div className="flex items-center space-x-2">
                    <Checkbox id="senha" />
                    <label htmlFor="senha" className="text-sm cursor-pointer">Proteger PDF com senha</label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Checkbox id="ocultar" />
                    <label htmlFor="ocultar" className="text-sm cursor-pointer">Ocultar dados sensíveis</label>
                  </div>
                </div>
              </div>

              {/* Entrega */}
              <div>
                <Label>Entrega</Label>
                <div className="space-y-3 mt-2">
                  <RadioGroup defaultValue="baixar">
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="baixar" id="baixar" />
                      <Label htmlFor="baixar" className="cursor-pointer">Baixar agora</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="email" id="email" />
                      <Label htmlFor="email" className="cursor-pointer">Enviar por e-mail</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="agendar" id="agendar" />
                      <Label htmlFor="agendar" className="cursor-pointer">Agendar (mensal/trimestral)</Label>
                    </div>
                  </RadioGroup>
                </div>
              </div>
            </div>

            <DialogFooter>
              <Button variant="outline" onClick={() => setShowExtratoModal(false)}>
                Cancelar
              </Button>
              <Button onClick={handleGerarExtrato}>
                Gerar Relatório
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>

        {/* Modal Gerar Carta (Multi-step) */}
        <Dialog open={showCartaModal} onOpenChange={(open) => {
          setShowCartaModal(open);
          if (!open) setCartaStep(1);
        }}>
          <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>Gerar carta de circularização</DialogTitle>
              <DialogDescription>
                Passo {cartaStep} de 4
              </DialogDescription>
            </DialogHeader>

            <div className="space-y-6 py-4">
              {/* Step 1 - Escopo */}
              {cartaStep === 1 && (
                <>
                  <div>
                    <Label>Conta virtual</Label>
                    <Select value={cartaAccount} onValueChange={setCartaAccount}>
                      <SelectTrigger className="mt-2">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="principal">Principal</SelectItem>
                        <SelectItem value="marketing">Marketing</SelectItem>
                        <SelectItem value="multiplas">Múltiplas contas</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <Label>Data de corte</Label>
                    <Popover>
                      <PopoverTrigger asChild>
                        <Button variant="outline" className="w-full mt-2 justify-start">
                          <CalendarIcon className="mr-2 h-4 w-4" />
                          {cartaDate ? format(cartaDate, "dd/MM/yyyy", { locale: ptBR }) : "Selecionar data"}
                        </Button>
                      </PopoverTrigger>
                      <PopoverContent className="w-auto p-0">
                        <Calendar mode="single" selected={cartaDate} onSelect={setCartaDate} initialFocus />
                      </PopoverContent>
                    </Popover>
                  </div>

                  <div>
                    <Label>Conteúdo</Label>
                    <div className="space-y-2 mt-2">
                      <div className="flex items-center space-x-2">
                        <Checkbox id="saldo" defaultChecked disabled />
                        <label htmlFor="saldo" className="text-sm">Saldo na data de corte</label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Checkbox id="resumo-mov" />
                        <label htmlFor="resumo-mov" className="text-sm cursor-pointer">Anexar resumo de movimentações</label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Checkbox id="bloqueados" />
                        <label htmlFor="bloqueados" className="text-sm cursor-pointer">Incluir saldos bloqueados/escrow</label>
                      </div>
                    </div>
                  </div>
                </>
              )}

              {/* Step 2 - Destinatário */}
              {cartaStep === 2 && (
                <>
                  <div>
                    <Label>Firma/Organização</Label>
                    <Input
                      className="mt-2"
                      placeholder="Nome da empresa ou auditoria"
                      value={cartaDestOrg}
                      onChange={(e) => setCartaDestOrg(e.target.value)}
                    />
                  </div>

                  <div>
                    <Label>CNPJ/CRC</Label>
                    <Input className="mt-2" placeholder="00.000.000/0000-00" />
                  </div>

                  <div>
                    <Label>Responsável</Label>
                    <Input className="mt-2" placeholder="Nome do responsável" />
                  </div>

                  <div>
                    <Label>E-mail</Label>
                    <Input
                      type="email"
                      className="mt-2"
                      placeholder="contato@auditoria.com"
                      value={cartaDestEmail}
                      onChange={(e) => setCartaDestEmail(e.target.value)}
                    />
                  </div>

                  <div>
                    <Label>Endereço completo</Label>
                    <Textarea className="mt-2" placeholder="Rua, número, complemento, cidade, UF" />
                  </div>
                </>
              )}

              {/* Step 3 - Assinatura & Timbre */}
              {cartaStep === 3 && (
                <>
                  <div>
                    <Label>Signatário</Label>
                    <Input
                      className="mt-2"
                      placeholder="Nome completo"
                      value={cartaSignatory}
                      onChange={(e) => setCartaSignatory(e.target.value)}
                    />
                  </div>

                  <div>
                    <Label>Cargo</Label>
                    <Input className="mt-2" placeholder="Ex: Diretor Financeiro" />
                  </div>

                  <div>
                    <Label>Tipo de assinatura</Label>
                    <RadioGroup defaultValue="axel" className="mt-2">
                      <div className="flex items-center space-x-2">
                        <RadioGroupItem value="ecnpj" id="ecnpj" />
                        <Label htmlFor="ecnpj" className="cursor-pointer">e-CNPJ (A1/A3)</Label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <RadioGroupItem value="axel" id="axel" />
                        <Label htmlFor="axel" className="cursor-pointer">Axel e-Sign</Label>
                      </div>
                    </RadioGroup>
                  </div>

                  <div>
                    <Label>Timbre</Label>
                    <RadioGroup defaultValue="whitelabel" className="mt-2">
                      <div className="flex items-center space-x-2">
                        <RadioGroupItem value="whitelabel" id="whitelabel" />
                        <Label htmlFor="whitelabel" className="cursor-pointer">Usar marca whitelabel</Label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <RadioGroupItem value="axel-brand" id="axel-brand" />
                        <Label htmlFor="axel-brand" className="cursor-pointer">Axel</Label>
                      </div>
                    </RadioGroup>
                  </div>
                </>
              )}

              {/* Step 4 - Entrega & Segurança + Preview */}
              {cartaStep === 4 && (
                <>
                  <div className="p-4 border rounded-lg bg-muted/50">
                    <h4 className="font-semibold mb-3">Prévia da Carta</h4>
                    <div className="space-y-2 text-sm">
                      <p><strong>Conta:</strong> {cartaAccount === "principal" ? "Principal" : cartaAccount}</p>
                      <p><strong>Data de corte:</strong> {cartaDate ? format(cartaDate, "dd/MM/yyyy", { locale: ptBR }) : "-"}</p>
                      <p><strong>Destinatário:</strong> {cartaDestOrg || "-"}</p>
                      <p><strong>E-mail:</strong> {cartaDestEmail || "-"}</p>
                      <p><strong>Signatário:</strong> {cartaSignatory || "-"}</p>
                    </div>
                  </div>

                  <div>
                    <Label>Validade do link</Label>
                    <Select defaultValue="15">
                      <SelectTrigger className="mt-2">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="7">7 dias</SelectItem>
                        <SelectItem value="15">15 dias</SelectItem>
                        <SelectItem value="30">30 dias</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <Label>Segurança</Label>
                    <div className="space-y-2 mt-2">
                      <div className="flex items-center space-x-2">
                        <Checkbox id="verificacao" />
                        <label htmlFor="verificacao" className="text-sm cursor-pointer">Exigir código de verificação</label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Checkbox id="senha-carta" />
                        <label htmlFor="senha-carta" className="text-sm cursor-pointer">Proteger PDF com senha</label>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center space-x-2">
                    <Checkbox id="enviar-email-carta" defaultChecked />
                    <label htmlFor="enviar-email-carta" className="text-sm cursor-pointer">
                      Enviar por e-mail ao destinatário
                    </label>
                  </div>
                </>
              )}
            </div>

            <DialogFooter>
              <Button variant="outline" onClick={() => setShowCartaModal(false)}>
                Cancelar
              </Button>
              {cartaStep > 1 && (
                <Button variant="outline" onClick={handlePrevCartaStep}>
                  Voltar
                </Button>
              )}
              {cartaStep < 4 ? (
                <Button onClick={handleNextCartaStep}>
                  Próximo
                </Button>
              ) : (
                <Button onClick={handleGerarCarta}>
                  Gerar e Enviar
                </Button>
              )}
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>
    </DashboardLayout>
  );
};

export default GatewayRelatorios;
