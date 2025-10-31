import { useState } from "react";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Switch } from "@/components/ui/switch";
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from "@/components/ui/alert-dialog";
import { CreditCard, Eye, EyeOff, Lock, Unlock, Snowflake, RotateCw, XCircle, Plus, Download, TrendingUp, AlertCircle } from "lucide-react";
import { toast } from "sonner";
import { Checkbox } from "@/components/ui/checkbox";

// Mock data
const mockCartoes = [
  {
    id: "CARD001",
    tipo: "virtual",
    portador: "Conta Principal",
    email: "principal@betfinance.com",
    conta: "principal",
    numero: "5234 **** **** 1234",
    cvv: "123",
    validade: "12/2027",
    status: "ativo",
    budget: { tipo: "mensal", valor: 10000, gasto: 4580 },
    limites: { porCompra: 2000, diario: 5000, mensal: 10000 },
    categorias: ["alimentacao", "transporte", "tecnologia"],
    regioes: ["BR"],
    canais: ["online", "presencial"],
    emissao: "2025-01-15"
  },
  {
    id: "CARD002",
    tipo: "virtual",
    portador: "Conta Marketing",
    email: "marketing@betfinance.com",
    conta: "marketing",
    numero: "5234 **** **** 5678",
    cvv: "456",
    validade: "06/2028",
    status: "ativo",
    budget: { tipo: "mensal", valor: 8000, gasto: 3200 },
    limites: { porCompra: 1500, diario: 3000, mensal: 8000 },
    categorias: ["marketing", "eventos", "tecnologia"],
    regioes: ["BR", "exterior"],
    canais: ["online", "presencial"],
    emissao: "2025-02-20"
  },
  {
    id: "CARD003",
    tipo: "fisico",
    portador: "Conta Operacional",
    email: "operacional@betfinance.com",
    conta: "operacional",
    numero: "5234 **** **** 9012",
    cvv: "789",
    validade: "03/2029",
    status: "ativo",
    budget: { tipo: "mensal", valor: 5000, gasto: 1750 },
    limites: { porCompra: 1000, diario: 2000, mensal: 5000 },
    categorias: ["escritorio", "transporte", "alimentacao"],
    regioes: ["BR"],
    canais: ["online", "presencial"],
    emissao: "2025-03-10"
  }
];

const statusColors = {
  ativo: "bg-green-500/10 text-green-500 border-green-500/20",
  bloqueado: "bg-red-500/10 text-red-500 border-red-500/20",
  congelado: "bg-blue-500/10 text-blue-500 border-blue-500/20"
};

const statusLabels = {
  ativo: "Ativo",
  bloqueado: "Bloqueado",
  congelado: "Congelado"
};

const categoriasMCC = [
  { value: "alimentacao", label: "Alimentação" },
  { value: "transporte", label: "Transporte" },
  { value: "tecnologia", label: "Tecnologia" },
  { value: "marketing", label: "Marketing" },
  { value: "eventos", label: "Eventos" },
  { value: "escritorio", label: "Escritório" },
  { value: "viagem", label: "Viagem" }
];

export default function Cartoes() {
  const [cartoes, setCartoes] = useState(mockCartoes);
  const [selectedCard, setSelectedCard] = useState<typeof mockCartoes[0] | null>(null);
  const [showCVV, setShowCVV] = useState<string | null>(null);
  
  const [formData, setFormData] = useState({
    conta: "principal",
    tipo: "virtual",
    portadorNome: "",
    portadorEmail: "",
    budgetTipo: "mensal",
    budgetValor: "",
    limitePorCompra: "",
    limiteDiario: "",
    limiteMensal: "",
    categorias: [] as string[],
    regioes: ["BR"],
    canais: ["online", "presencial"],
    validade: "12"
  });

  const handleEmitirCartao = () => {
    if (!formData.portadorNome || !formData.portadorEmail || !formData.budgetValor) {
      toast.error("Preencha todos os campos obrigatórios");
      return;
    }

    const novoCartao = {
      id: `CARD${String(cartoes.length + 1).padStart(3, '0')}`,
      tipo: formData.tipo as "virtual" | "fisico",
      portador: formData.portadorNome,
      email: formData.portadorEmail,
      conta: formData.conta,
      numero: `5234 **** **** ${Math.floor(1000 + Math.random() * 9000)}`,
      cvv: String(Math.floor(100 + Math.random() * 900)),
      validade: `${new Date().getMonth() + 1}/${new Date().getFullYear() + parseInt(formData.validade)}`,
      status: "ativo" as const,
      budget: {
        tipo: formData.budgetTipo,
        valor: parseFloat(formData.budgetValor),
        gasto: 0
      },
      limites: {
        porCompra: parseFloat(formData.limitePorCompra) || 1000,
        diario: parseFloat(formData.limiteDiario) || 2000,
        mensal: parseFloat(formData.limiteMensal) || 5000
      },
      categorias: formData.categorias,
      regioes: formData.regioes,
      canais: formData.canais,
      emissao: new Date().toISOString().split('T')[0]
    };

    setCartoes([novoCartao, ...cartoes]);
    toast.success("Cartão emitido com sucesso!");
    
    // Reset form
    setFormData({
      conta: "principal",
      tipo: "virtual",
      portadorNome: "",
      portadorEmail: "",
      budgetTipo: "mensal",
      budgetValor: "",
      limitePorCompra: "",
      limiteDiario: "",
      limiteMensal: "",
      categorias: [],
      regioes: ["BR"],
      canais: ["online", "presencial"],
      validade: "12"
    });
  };

  const handleBloquear = (id: string) => {
    setCartoes(cartoes.map(c => c.id === id ? { ...c, status: "bloqueado" as const } : c));
    toast.success("Cartão bloqueado");
  };

  const handleDesbloquear = (id: string) => {
    setCartoes(cartoes.map(c => c.id === id ? { ...c, status: "ativo" as const } : c));
    toast.success("Cartão desbloqueado");
  };

  const handleCongelar = (id: string) => {
    setCartoes(cartoes.map(c => c.id === id ? { ...c, status: "congelado" as const } : c));
    toast.success("Cartão congelado temporariamente");
  };

  const handleEncerrar = (id: string) => {
    setCartoes(cartoes.filter(c => c.id !== id));
    toast.success("Cartão encerrado");
  };

  const toggleCategoria = (categoria: string) => {
    setFormData({
      ...formData,
      categorias: formData.categorias.includes(categoria)
        ? formData.categorias.filter(c => c !== categoria)
        : [...formData.categorias, categoria]
    });
  };

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Cartões Pré-pagos</h1>
          <p className="text-muted-foreground mt-1">Gerencie cartões departamentais e corporativos</p>
        </div>

        <Tabs defaultValue="meus-cartoes" className="space-y-6">
          <TabsList className="grid w-full max-w-2xl grid-cols-3">
            <TabsTrigger value="meus-cartoes">Meus Cartões</TabsTrigger>
            <TabsTrigger value="emitir">Emitir Cartão</TabsTrigger>
            <TabsTrigger value="relatorios">Relatórios</TabsTrigger>
          </TabsList>

          <TabsContent value="meus-cartoes" className="space-y-6">
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {cartoes.map((cartao) => (
                <Card key={cartao.id} className="relative overflow-hidden">
                  <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-primary opacity-10 rounded-full -mr-16 -mt-16" />
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div className="space-y-1">
                        <Badge variant="outline" className="mb-2">
                          {cartao.tipo === "virtual" ? "Virtual" : "Físico"}
                        </Badge>
                        <CardTitle className="text-lg">{cartao.portador}</CardTitle>
                        <p className="text-sm text-muted-foreground">{cartao.email}</p>
                      </div>
                      <Badge variant="outline" className={statusColors[cartao.status]}>
                        {statusLabels[cartao.status]}
                      </Badge>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="text-lg font-mono tracking-wider">{cartao.numero}</span>
                        <Sheet>
                          <SheetTrigger asChild>
                            <Button 
                              variant="ghost" 
                              size="sm"
                              onClick={() => setSelectedCard(cartao)}
                            >
                              <Eye className="w-4 h-4" />
                            </Button>
                          </SheetTrigger>
                          <SheetContent className="w-full sm:max-w-lg overflow-y-auto">
                            <SheetHeader>
                              <SheetTitle>Detalhes do Cartão</SheetTitle>
                              <SheetDescription>
                                {selectedCard?.portador}
                              </SheetDescription>
                            </SheetHeader>
                            {selectedCard && (
                              <div className="space-y-6 mt-6">
                                <Card className="bg-gradient-primary text-white">
                                  <CardContent className="pt-6 space-y-4">
                                    <div className="flex justify-between items-start">
                                      <CreditCard className="w-10 h-10 opacity-80" />
                                      <Badge variant="outline" className="bg-white/20 text-white border-white/30">
                                        {selectedCard.tipo === "virtual" ? "Virtual" : "Físico"}
                                      </Badge>
                                    </div>
                                    <div className="space-y-2">
                                      <p className="text-xl font-mono tracking-wider">
                                        {selectedCard.numero}
                                      </p>
                                      <div className="flex gap-6 text-sm">
                                        <div>
                                          <p className="text-white/70">Validade</p>
                                          <p className="font-semibold">{selectedCard.validade}</p>
                                        </div>
                                        <div>
                                          <p className="text-white/70">CVV</p>
                                          <div className="flex items-center gap-2">
                                            <p className="font-semibold">
                                              {showCVV === selectedCard.id ? selectedCard.cvv : "•••"}
                                            </p>
                                            <Button
                                              variant="ghost"
                                              size="sm"
                                              className="h-6 w-6 p-0 text-white hover:bg-white/20"
                                              onClick={() => setShowCVV(showCVV === selectedCard.id ? null : selectedCard.id)}
                                            >
                                              {showCVV === selectedCard.id ? (
                                                <EyeOff className="w-3 h-3" />
                                              ) : (
                                                <Eye className="w-3 h-3" />
                                              )}
                                            </Button>
                                          </div>
                                        </div>
                                      </div>
                                      <p className="text-white/90 font-medium">{selectedCard.portador}</p>
                                    </div>
                                  </CardContent>
                                </Card>

                                <div className="space-y-4">
                                  <div>
                                    <p className="text-sm text-muted-foreground">Status</p>
                                    <Badge variant="outline" className={statusColors[selectedCard.status]}>
                                      {statusLabels[selectedCard.status]}
                                    </Badge>
                                  </div>

                                  <div>
                                    <p className="text-sm text-muted-foreground mb-2">Budget {selectedCard.budget.tipo}</p>
                                    <div className="space-y-2">
                                      <div className="flex justify-between text-sm">
                                        <span>Gasto</span>
                                        <span className="font-semibold">
                                          R$ {selectedCard.budget.gasto.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                                        </span>
                                      </div>
                                      <div className="w-full bg-muted rounded-full h-2">
                                        <div 
                                          className="bg-primary h-2 rounded-full transition-all"
                                          style={{ width: `${(selectedCard.budget.gasto / selectedCard.budget.valor) * 100}%` }}
                                        />
                                      </div>
                                      <div className="flex justify-between text-sm">
                                        <span className="text-muted-foreground">Disponível</span>
                                        <span className="font-semibold">
                                          R$ {(selectedCard.budget.valor - selectedCard.budget.gasto).toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                                        </span>
                                      </div>
                                    </div>
                                  </div>

                                  <div className="grid grid-cols-3 gap-4">
                                    <div>
                                      <p className="text-xs text-muted-foreground">Por compra</p>
                                      <p className="text-sm font-semibold">
                                        R$ {selectedCard.limites.porCompra.toLocaleString('pt-BR')}
                                      </p>
                                    </div>
                                    <div>
                                      <p className="text-xs text-muted-foreground">Diário</p>
                                      <p className="text-sm font-semibold">
                                        R$ {selectedCard.limites.diario.toLocaleString('pt-BR')}
                                      </p>
                                    </div>
                                    <div>
                                      <p className="text-xs text-muted-foreground">Mensal</p>
                                      <p className="text-sm font-semibold">
                                        R$ {selectedCard.limites.mensal.toLocaleString('pt-BR')}
                                      </p>
                                    </div>
                                  </div>

                                  <div>
                                    <p className="text-sm text-muted-foreground mb-2">Categorias permitidas</p>
                                    <div className="flex flex-wrap gap-2">
                                      {selectedCard.categorias.map(cat => (
                                        <Badge key={cat} variant="outline">
                                          {categoriasMCC.find(c => c.value === cat)?.label}
                                        </Badge>
                                      ))}
                                    </div>
                                  </div>

                                  <div className="grid grid-cols-2 gap-4">
                                    <div>
                                      <p className="text-sm text-muted-foreground mb-2">Regiões</p>
                                      <div className="flex flex-wrap gap-2">
                                        {selectedCard.regioes.map(r => (
                                          <Badge key={r} variant="outline">{r}</Badge>
                                        ))}
                                      </div>
                                    </div>
                                    <div>
                                      <p className="text-sm text-muted-foreground mb-2">Canais</p>
                                      <div className="flex flex-wrap gap-2">
                                        {selectedCard.canais.map(c => (
                                          <Badge key={c} variant="outline">{c}</Badge>
                                        ))}
                                      </div>
                                    </div>
                                  </div>
                                </div>

                                <div className="space-y-3 pt-4 border-t">
                                  {selectedCard.status === "ativo" && (
                                    <>
                                      <Button 
                                        variant="outline" 
                                        className="w-full"
                                        onClick={() => handleCongelar(selectedCard.id)}
                                      >
                                        <Snowflake className="w-4 h-4 mr-2" />
                                        Congelar Temporariamente
                                      </Button>
                                      <AlertDialog>
                                        <AlertDialogTrigger asChild>
                                          <Button variant="outline" className="w-full">
                                            <Lock className="w-4 h-4 mr-2" />
                                            Bloquear Cartão
                                          </Button>
                                        </AlertDialogTrigger>
                                        <AlertDialogContent>
                                          <AlertDialogHeader>
                                            <AlertDialogTitle>Bloquear Cartão</AlertDialogTitle>
                                            <AlertDialogDescription>
                                              O cartão será bloqueado e não poderá ser usado até ser desbloqueado.
                                            </AlertDialogDescription>
                                          </AlertDialogHeader>
                                          <AlertDialogFooter>
                                            <AlertDialogCancel>Cancelar</AlertDialogCancel>
                                            <AlertDialogAction onClick={() => handleBloquear(selectedCard.id)}>
                                              Bloquear
                                            </AlertDialogAction>
                                          </AlertDialogFooter>
                                        </AlertDialogContent>
                                      </AlertDialog>
                                    </>
                                  )}

                                  {selectedCard.status === "bloqueado" && (
                                    <Button 
                                      variant="outline" 
                                      className="w-full"
                                      onClick={() => handleDesbloquear(selectedCard.id)}
                                    >
                                      <Unlock className="w-4 h-4 mr-2" />
                                      Desbloquear Cartão
                                    </Button>
                                  )}

                                  {selectedCard.status === "congelado" && (
                                    <Button 
                                      variant="outline" 
                                      className="w-full"
                                      onClick={() => handleDesbloquear(selectedCard.id)}
                                    >
                                      <Unlock className="w-4 h-4 mr-2" />
                                      Descongelar Cartão
                                    </Button>
                                  )}

                                  <Button variant="outline" className="w-full">
                                    <RotateCw className="w-4 h-4 mr-2" />
                                    Reemitir Cartão
                                  </Button>

                                  <AlertDialog>
                                    <AlertDialogTrigger asChild>
                                      <Button variant="outline" className="w-full text-destructive hover:text-destructive">
                                        <XCircle className="w-4 h-4 mr-2" />
                                        Encerrar Cartão
                                      </Button>
                                    </AlertDialogTrigger>
                                    <AlertDialogContent>
                                      <AlertDialogHeader>
                                        <AlertDialogTitle>Encerrar Cartão</AlertDialogTitle>
                                        <AlertDialogDescription>
                                          Esta ação é permanente e não pode ser desfeita. O cartão será cancelado.
                                        </AlertDialogDescription>
                                      </AlertDialogHeader>
                                      <AlertDialogFooter>
                                        <AlertDialogCancel>Cancelar</AlertDialogCancel>
                                        <AlertDialogAction 
                                          onClick={() => handleEncerrar(selectedCard.id)}
                                          className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
                                        >
                                          Encerrar
                                        </AlertDialogAction>
                                      </AlertDialogFooter>
                                    </AlertDialogContent>
                                  </AlertDialog>
                                </div>
                              </div>
                            )}
                          </SheetContent>
                        </Sheet>
                      </div>
                      <div className="flex items-center gap-4 text-sm text-muted-foreground">
                        <span>{cartao.validade}</span>
                        <span>•</span>
                        <span className="capitalize">{cartao.conta}</span>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span className="text-muted-foreground">Budget {cartao.budget.tipo}</span>
                        <span className="font-semibold">
                          {((cartao.budget.gasto / cartao.budget.valor) * 100).toFixed(0)}%
                        </span>
                      </div>
                      <div className="w-full bg-muted rounded-full h-2">
                        <div 
                          className="bg-primary h-2 rounded-full transition-all"
                          style={{ width: `${(cartao.budget.gasto / cartao.budget.valor) * 100}%` }}
                        />
                      </div>
                      <div className="flex justify-between text-xs text-muted-foreground">
                        <span>R$ {cartao.budget.gasto.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}</span>
                        <span>R$ {cartao.budget.valor.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}

              <Card className="border-dashed flex items-center justify-center min-h-[300px] hover:border-primary/50 transition-colors cursor-pointer">
                <div className="text-center p-6">
                  <Plus className="w-12 h-12 mx-auto mb-4 text-muted-foreground" />
                  <h3 className="font-semibold mb-2">Emitir Novo Cartão</h3>
                  <p className="text-sm text-muted-foreground mb-4">
                    Crie um novo cartão pré-pago departamental
                  </p>
                  <Button variant="outline">Começar</Button>
                </div>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="emitir" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Emitir Novo Cartão</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid gap-6 md:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="conta">Conta *</Label>
                    <Select value={formData.conta} onValueChange={(value) => setFormData({ ...formData, conta: value })}>
                      <SelectTrigger id="conta">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="principal">Conta Principal</SelectItem>
                        <SelectItem value="marketing">Conta Marketing</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="tipo">Tipo de Cartão *</Label>
                    <Select value={formData.tipo} onValueChange={(value) => setFormData({ ...formData, tipo: value })}>
                      <SelectTrigger id="tipo">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="virtual">Virtual</SelectItem>
                        <SelectItem value="fisico">Físico</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="grid gap-6 md:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="portadorNome">Nome do Portador *</Label>
                    <Input
                      id="portadorNome"
                      placeholder="Nome completo"
                      value={formData.portadorNome}
                      onChange={(e) => setFormData({ ...formData, portadorNome: e.target.value })}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="portadorEmail">E-mail do Portador *</Label>
                    <Input
                      id="portadorEmail"
                      type="email"
                      placeholder="email@empresa.com"
                      value={formData.portadorEmail}
                      onChange={(e) => setFormData({ ...formData, portadorEmail: e.target.value })}
                    />
                  </div>
                </div>

                <div className="space-y-4 p-4 border rounded-lg">
                  <h3 className="font-semibold">Budget e Limites</h3>
                  
                  <div className="grid gap-6 md:grid-cols-2">
                    <div className="space-y-2">
                      <Label htmlFor="budgetTipo">Tipo de Budget *</Label>
                      <Select value={formData.budgetTipo} onValueChange={(value) => setFormData({ ...formData, budgetTipo: value })}>
                        <SelectTrigger id="budgetTipo">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="unico">Único</SelectItem>
                          <SelectItem value="semanal">Semanal</SelectItem>
                          <SelectItem value="mensal">Mensal</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="budgetValor">Valor do Budget *</Label>
                      <Input
                        id="budgetValor"
                        type="number"
                        placeholder="5000.00"
                        step="0.01"
                        value={formData.budgetValor}
                        onChange={(e) => setFormData({ ...formData, budgetValor: e.target.value })}
                      />
                    </div>
                  </div>

                  <div className="grid gap-6 md:grid-cols-3">
                    <div className="space-y-2">
                      <Label htmlFor="limitePorCompra">Limite por Compra</Label>
                      <Input
                        id="limitePorCompra"
                        type="number"
                        placeholder="1000.00"
                        step="0.01"
                        value={formData.limitePorCompra}
                        onChange={(e) => setFormData({ ...formData, limitePorCompra: e.target.value })}
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="limiteDiario">Limite Diário</Label>
                      <Input
                        id="limiteDiario"
                        type="number"
                        placeholder="2000.00"
                        step="0.01"
                        value={formData.limiteDiario}
                        onChange={(e) => setFormData({ ...formData, limiteDiario: e.target.value })}
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="limiteMensal">Limite Mensal</Label>
                      <Input
                        id="limiteMensal"
                        type="number"
                        placeholder="5000.00"
                        step="0.01"
                        value={formData.limiteMensal}
                        onChange={(e) => setFormData({ ...formData, limiteMensal: e.target.value })}
                      />
                    </div>
                  </div>
                </div>

                <div className="space-y-4 p-4 border rounded-lg">
                  <h3 className="font-semibold">Regras e Restrições</h3>
                  
                  <div className="space-y-3">
                    <Label>Categorias Permitidas (MCC)</Label>
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                      {categoriasMCC.map((cat) => (
                        <div key={cat.value} className="flex items-center space-x-2">
                          <Checkbox
                            id={cat.value}
                            checked={formData.categorias.includes(cat.value)}
                            onCheckedChange={() => toggleCategoria(cat.value)}
                          />
                          <label
                            htmlFor={cat.value}
                            className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                          >
                            {cat.label}
                          </label>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="grid gap-6 md:grid-cols-2">
                    <div className="space-y-3">
                      <Label>Regiões</Label>
                      <div className="space-y-2">
                        <div className="flex items-center space-x-2">
                          <Checkbox id="regiao-br" defaultChecked />
                          <label htmlFor="regiao-br" className="text-sm">Brasil</label>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Checkbox id="regiao-exterior" />
                          <label htmlFor="regiao-exterior" className="text-sm">Exterior</label>
                        </div>
                      </div>
                    </div>

                    <div className="space-y-3">
                      <Label>Canais</Label>
                      <div className="space-y-2">
                        <div className="flex items-center space-x-2">
                          <Checkbox id="canal-online" defaultChecked />
                          <label htmlFor="canal-online" className="text-sm">Online</label>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Checkbox id="canal-presencial" defaultChecked />
                          <label htmlFor="canal-presencial" className="text-sm">Presencial</label>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Checkbox id="canal-saque" />
                          <label htmlFor="canal-saque" className="text-sm">Saque</label>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="validade">Validade (meses)</Label>
                    <Select value={formData.validade} onValueChange={(value) => setFormData({ ...formData, validade: value })}>
                      <SelectTrigger id="validade">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="12">12 meses</SelectItem>
                        <SelectItem value="24">24 meses</SelectItem>
                        <SelectItem value="36">36 meses</SelectItem>
                        <SelectItem value="48">48 meses</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="flex gap-3 pt-4">
                  <Button onClick={handleEmitirCartao} className="flex-1" variant="cta">
                    <CreditCard className="w-4 h-4 mr-2" />
                    Emitir Cartão
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="relatorios" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Relatórios e KPIs</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid gap-4 md:grid-cols-3">
                  <Card>
                    <CardContent className="pt-6">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-sm text-muted-foreground">Gasto Total</p>
                          <p className="text-2xl font-bold">R$ 3.230,00</p>
                          <p className="text-xs text-green-500 flex items-center gap-1 mt-1">
                            <TrendingUp className="w-3 h-3" />
                            12% vs mês anterior
                          </p>
                        </div>
                        <div className="w-12 h-12 rounded-full bg-blue-500/10 flex items-center justify-center">
                          <CreditCard className="w-6 h-6 text-blue-500" />
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardContent className="pt-6">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-sm text-muted-foreground">Cartões Ativos</p>
                          <p className="text-2xl font-bold">{cartoes.filter(c => c.status === "ativo").length}</p>
                          <p className="text-xs text-muted-foreground mt-1">
                            de {cartoes.length} total
                          </p>
                        </div>
                        <div className="w-12 h-12 rounded-full bg-green-500/10 flex items-center justify-center">
                          <CreditCard className="w-6 h-6 text-green-500" />
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardContent className="pt-6">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-sm text-muted-foreground">Alertas</p>
                          <p className="text-2xl font-bold">2</p>
                          <p className="text-xs text-orange-500 flex items-center gap-1 mt-1">
                            <AlertCircle className="w-3 h-3" />
                            Estouro de budget
                          </p>
                        </div>
                        <div className="w-12 h-12 rounded-full bg-orange-500/10 flex items-center justify-center">
                          <AlertCircle className="w-6 h-6 text-orange-500" />
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>

                <div className="space-y-4">
                  <h3 className="font-semibold">Filtros</h3>
                  <div className="grid gap-4 md:grid-cols-4">
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Conta" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">Todas</SelectItem>
                        <SelectItem value="principal">Principal</SelectItem>
                        <SelectItem value="marketing">Marketing</SelectItem>
                      </SelectContent>
                    </Select>

                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Portador" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">Todos</SelectItem>
                        {cartoes.map(c => (
                          <SelectItem key={c.id} value={c.id}>{c.portador}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>

                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Categoria" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">Todas</SelectItem>
                        {categoriasMCC.map(cat => (
                          <SelectItem key={cat.value} value={cat.value}>{cat.label}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>

                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Período" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="7d">Últimos 7 dias</SelectItem>
                        <SelectItem value="30d">Últimos 30 dias</SelectItem>
                        <SelectItem value="90d">Últimos 90 dias</SelectItem>
                        <SelectItem value="custom">Personalizado</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="flex gap-3">
                  <Button variant="outline" className="flex-1">
                    <Download className="w-4 h-4 mr-2" />
                    Exportar CSV
                  </Button>
                  <Button variant="outline" className="flex-1">
                    <Download className="w-4 h-4 mr-2" />
                    Exportar PDF
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </DashboardLayout>
  );
}
