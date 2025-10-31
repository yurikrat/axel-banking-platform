import { useState } from "react";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from "@/components/ui/alert-dialog";
import { FileText, Download, Copy, Mail, X, Eye, CheckCircle2, XCircle } from "lucide-react";
import { toast } from "sonner";

// Mock data
const mockBoletos = [
  {
    id: "BOL001",
    nossoNumero: "12345678901",
    sacado: "João Silva Santos",
    cpfCnpj: "123.456.789-00",
    valor: 1500.00,
    vencimento: "2025-11-15",
    status: "emitido",
    linhaDigitavel: "34191.79001 01043.510047 91020.150008 1 96610000150000",
    emissao: "2025-10-31"
  },
  {
    id: "BOL002",
    nossoNumero: "12345678902",
    sacado: "Maria Oliveira",
    cpfCnpj: "987.654.321-00",
    valor: 2300.00,
    vencimento: "2025-11-10",
    status: "compensado",
    linhaDigitavel: "34191.79001 01043.510047 91020.150008 2 96610000230000",
    emissao: "2025-10-28",
    compensacao: "2025-11-09"
  },
  {
    id: "BOL003",
    nossoNumero: "12345678903",
    sacado: "Empresa XYZ Ltda",
    cpfCnpj: "12.345.678/0001-90",
    valor: 5000.00,
    vencimento: "2025-11-05",
    status: "cancelado",
    linhaDigitavel: "34191.79001 01043.510047 91020.150008 3 96610000500000",
    emissao: "2025-10-25"
  }
];

const statusColors = {
  emitido: "bg-blue-500/10 text-blue-500 border-blue-500/20",
  compensado: "bg-green-500/10 text-green-500 border-green-500/20",
  cancelado: "bg-red-500/10 text-red-500 border-red-500/20"
};

const statusLabels = {
  emitido: "Emitido",
  compensado: "Compensado",
  cancelado: "Cancelado"
};

export default function Boletos() {
  const [selectedAccount, setSelectedAccount] = useState("principal");
  const [formData, setFormData] = useState({
    sacadoNome: "",
    sacadoCpfCnpj: "",
    valor: "",
    vencimento: "",
    instrucoes: "",
    multa: "",
    juros: "",
    desconto: ""
  });
  const [boletos, setBoletos] = useState(mockBoletos);
  const [selectedBoleto, setSelectedBoleto] = useState<typeof mockBoletos[0] | null>(null);

  const handleEmitir = () => {
    if (!formData.sacadoNome || !formData.sacadoCpfCnpj || !formData.valor || !formData.vencimento) {
      toast.error("Preencha todos os campos obrigatórios");
      return;
    }

    const novoBoleto = {
      id: `BOL${String(boletos.length + 1).padStart(3, '0')}`,
      nossoNumero: String(Math.floor(Math.random() * 100000000000)),
      sacado: formData.sacadoNome,
      cpfCnpj: formData.sacadoCpfCnpj,
      valor: parseFloat(formData.valor),
      vencimento: formData.vencimento,
      status: "emitido" as const,
      linhaDigitavel: `34191.79001 01043.510047 91020.150008 ${boletos.length + 1} 96610000${String(parseFloat(formData.valor) * 100).padStart(6, '0')}`,
      emissao: new Date().toISOString().split('T')[0]
    };

    setBoletos([novoBoleto, ...boletos]);
    toast.success("Boleto emitido com sucesso!");
    setFormData({
      sacadoNome: "",
      sacadoCpfCnpj: "",
      valor: "",
      vencimento: "",
      instrucoes: "",
      multa: "",
      juros: "",
      desconto: ""
    });
  };

  const handleCopiarLinha = (linha: string) => {
    navigator.clipboard.writeText(linha);
    toast.success("Linha digitável copiada!");
  };

  const handleBaixaManual = (id: string) => {
    setBoletos(boletos.map(b => 
      b.id === id ? { ...b, status: "compensado" as const, compensacao: new Date().toISOString().split('T')[0] } : b
    ));
    toast.success("Boleto baixado manualmente");
  };

  const handleCancelar = (id: string) => {
    setBoletos(boletos.map(b => 
      b.id === id ? { ...b, status: "cancelado" as const } : b
    ));
    toast.success("Boleto cancelado");
  };

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Boletos & Cobranças</h1>
          <p className="text-muted-foreground mt-1">Emita e gerencie boletos de cobrança</p>
        </div>

        <Tabs defaultValue="emitir" className="space-y-6">
          <TabsList className="grid w-full max-w-md grid-cols-2">
            <TabsTrigger value="emitir">Emitir Boleto</TabsTrigger>
            <TabsTrigger value="gestao">Gestão de Boletos</TabsTrigger>
          </TabsList>

          <TabsContent value="emitir" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Nova Cobrança</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid gap-6 md:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="account">Conta de Cobrança *</Label>
                    <Select value={selectedAccount} onValueChange={setSelectedAccount}>
                      <SelectTrigger id="account">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="principal">Conta Principal</SelectItem>
                        <SelectItem value="marketing">Conta Marketing</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="cpfCnpj">CPF/CNPJ do Sacado *</Label>
                    <Input
                      id="cpfCnpj"
                      placeholder="000.000.000-00"
                      value={formData.sacadoCpfCnpj}
                      onChange={(e) => setFormData({ ...formData, sacadoCpfCnpj: e.target.value })}
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="nome">Nome do Sacado *</Label>
                  <Input
                    id="nome"
                    placeholder="Nome completo ou razão social"
                    value={formData.sacadoNome}
                    onChange={(e) => setFormData({ ...formData, sacadoNome: e.target.value })}
                  />
                </div>

                <div className="grid gap-6 md:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="valor">Valor *</Label>
                    <Input
                      id="valor"
                      type="number"
                      placeholder="0,00"
                      step="0.01"
                      value={formData.valor}
                      onChange={(e) => setFormData({ ...formData, valor: e.target.value })}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="vencimento">Vencimento *</Label>
                    <Input
                      id="vencimento"
                      type="date"
                      value={formData.vencimento}
                      onChange={(e) => setFormData({ ...formData, vencimento: e.target.value })}
                    />
                  </div>
                </div>

                <div className="grid gap-6 md:grid-cols-3">
                  <div className="space-y-2">
                    <Label htmlFor="multa">Multa (%)</Label>
                    <Input
                      id="multa"
                      type="number"
                      placeholder="2,00"
                      step="0.01"
                      value={formData.multa}
                      onChange={(e) => setFormData({ ...formData, multa: e.target.value })}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="juros">Juros ao mês (%)</Label>
                    <Input
                      id="juros"
                      type="number"
                      placeholder="1,00"
                      step="0.01"
                      value={formData.juros}
                      onChange={(e) => setFormData({ ...formData, juros: e.target.value })}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="desconto">Desconto (%)</Label>
                    <Input
                      id="desconto"
                      type="number"
                      placeholder="0,00"
                      step="0.01"
                      value={formData.desconto}
                      onChange={(e) => setFormData({ ...formData, desconto: e.target.value })}
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="instrucoes">Instruções</Label>
                  <Textarea
                    id="instrucoes"
                    placeholder="Instruções adicionais para o boleto..."
                    value={formData.instrucoes}
                    onChange={(e) => setFormData({ ...formData, instrucoes: e.target.value })}
                    rows={3}
                  />
                </div>

                <div className="flex gap-3 pt-4">
                  <Button onClick={handleEmitir} className="flex-1" variant="cta">
                    <FileText className="w-4 h-4 mr-2" />
                    Emitir Boleto
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="gestao" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Boletos Emitidos</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="rounded-md border">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Nosso Número</TableHead>
                        <TableHead>Sacado</TableHead>
                        <TableHead>CPF/CNPJ</TableHead>
                        <TableHead>Valor</TableHead>
                        <TableHead>Vencimento</TableHead>
                        <TableHead>Status</TableHead>
                        <TableHead className="text-right">Ações</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {boletos.map((boleto) => (
                        <TableRow key={boleto.id}>
                          <TableCell className="font-mono text-sm">{boleto.nossoNumero}</TableCell>
                          <TableCell>{boleto.sacado}</TableCell>
                          <TableCell className="font-mono text-sm">{boleto.cpfCnpj}</TableCell>
                          <TableCell className="font-semibold">
                            R$ {boleto.valor.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                          </TableCell>
                          <TableCell>{new Date(boleto.vencimento).toLocaleDateString('pt-BR')}</TableCell>
                          <TableCell>
                            <Badge variant="outline" className={statusColors[boleto.status]}>
                              {statusLabels[boleto.status]}
                            </Badge>
                          </TableCell>
                          <TableCell className="text-right">
                            <Sheet>
                              <SheetTrigger asChild>
                                <Button 
                                  variant="ghost" 
                                  size="sm"
                                  onClick={() => setSelectedBoleto(boleto)}
                                >
                                  <Eye className="w-4 h-4" />
                                </Button>
                              </SheetTrigger>
                              <SheetContent className="w-full sm:max-w-lg overflow-y-auto">
                                <SheetHeader>
                                  <SheetTitle>Detalhes do Boleto</SheetTitle>
                                  <SheetDescription>
                                    Nosso Número: {selectedBoleto?.nossoNumero}
                                  </SheetDescription>
                                </SheetHeader>
                                {selectedBoleto && (
                                  <div className="space-y-6 mt-6">
                                    <div className="space-y-4">
                                      <div>
                                        <p className="text-sm text-muted-foreground">Status</p>
                                        <Badge variant="outline" className={statusColors[selectedBoleto.status]}>
                                          {statusLabels[selectedBoleto.status]}
                                        </Badge>
                                      </div>

                                      <div>
                                        <p className="text-sm text-muted-foreground">Sacado</p>
                                        <p className="font-medium">{selectedBoleto.sacado}</p>
                                        <p className="text-sm font-mono">{selectedBoleto.cpfCnpj}</p>
                                      </div>

                                      <div className="grid grid-cols-2 gap-4">
                                        <div>
                                          <p className="text-sm text-muted-foreground">Valor</p>
                                          <p className="text-lg font-bold">
                                            R$ {selectedBoleto.valor.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                                          </p>
                                        </div>
                                        <div>
                                          <p className="text-sm text-muted-foreground">Vencimento</p>
                                          <p className="font-medium">
                                            {new Date(selectedBoleto.vencimento).toLocaleDateString('pt-BR')}
                                          </p>
                                        </div>
                                      </div>

                                      <div>
                                        <p className="text-sm text-muted-foreground">Emissão</p>
                                        <p className="font-medium">
                                          {new Date(selectedBoleto.emissao).toLocaleDateString('pt-BR')}
                                        </p>
                                      </div>

                                      {selectedBoleto.compensacao && (
                                        <div>
                                          <p className="text-sm text-muted-foreground">Compensação</p>
                                          <p className="font-medium">
                                            {new Date(selectedBoleto.compensacao).toLocaleDateString('pt-BR')}
                                          </p>
                                        </div>
                                      )}

                                      <div className="space-y-2">
                                        <p className="text-sm text-muted-foreground">Linha Digitável</p>
                                        <div className="flex gap-2">
                                          <code className="flex-1 text-xs bg-muted p-3 rounded-md break-all">
                                            {selectedBoleto.linhaDigitavel}
                                          </code>
                                          <Button 
                                            size="sm" 
                                            variant="outline"
                                            onClick={() => handleCopiarLinha(selectedBoleto.linhaDigitavel)}
                                          >
                                            <Copy className="w-4 h-4" />
                                          </Button>
                                        </div>
                                      </div>
                                    </div>

                                    <div className="space-y-3 pt-4 border-t">
                                      <Button variant="outline" className="w-full">
                                        <Download className="w-4 h-4 mr-2" />
                                        Baixar PDF
                                      </Button>
                                      <Button variant="outline" className="w-full">
                                        <Mail className="w-4 h-4 mr-2" />
                                        Enviar por E-mail
                                      </Button>

                                      {selectedBoleto.status === "emitido" && (
                                        <>
                                          <AlertDialog>
                                            <AlertDialogTrigger asChild>
                                              <Button variant="outline" className="w-full">
                                                <CheckCircle2 className="w-4 h-4 mr-2" />
                                                Baixa Manual
                                              </Button>
                                            </AlertDialogTrigger>
                                            <AlertDialogContent>
                                              <AlertDialogHeader>
                                                <AlertDialogTitle>Confirmar Baixa Manual</AlertDialogTitle>
                                                <AlertDialogDescription>
                                                  Tem certeza que deseja realizar a baixa manual deste boleto? Esta ação criará um lançamento no extrato.
                                                </AlertDialogDescription>
                                              </AlertDialogHeader>
                                              <AlertDialogFooter>
                                                <AlertDialogCancel>Cancelar</AlertDialogCancel>
                                                <AlertDialogAction onClick={() => handleBaixaManual(selectedBoleto.id)}>
                                                  Confirmar Baixa
                                                </AlertDialogAction>
                                              </AlertDialogFooter>
                                            </AlertDialogContent>
                                          </AlertDialog>

                                          <AlertDialog>
                                            <AlertDialogTrigger asChild>
                                              <Button variant="outline" className="w-full text-destructive hover:text-destructive">
                                                <XCircle className="w-4 h-4 mr-2" />
                                                Cancelar Boleto
                                              </Button>
                                            </AlertDialogTrigger>
                                            <AlertDialogContent>
                                              <AlertDialogHeader>
                                                <AlertDialogTitle>Cancelar Boleto</AlertDialogTitle>
                                                <AlertDialogDescription>
                                                  Tem certeza que deseja cancelar este boleto? Esta ação não pode ser desfeita.
                                                </AlertDialogDescription>
                                              </AlertDialogHeader>
                                              <AlertDialogFooter>
                                                <AlertDialogCancel>Voltar</AlertDialogCancel>
                                                <AlertDialogAction 
                                                  onClick={() => handleCancelar(selectedBoleto.id)}
                                                  className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
                                                >
                                                  Cancelar Boleto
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
}
