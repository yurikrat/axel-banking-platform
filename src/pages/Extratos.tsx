import { useState } from "react";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Sheet, SheetContent, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Download, FileText, Filter, CalendarIcon, Search, Paperclip, CheckCircle2, Clock, AlertCircle } from "lucide-react";
import { format } from "date-fns";
import { ptBR } from "date-fns/locale";
import { cn } from "@/lib/utils";

// Mock data
const mockTransactions = [
  {
    id: "1",
    date: new Date(2025, 9, 30, 14, 32),
    description: "Transferência PIX - João Silva",
    type: "saída",
    debit: 500.00,
    credit: null,
    balanceAfter: 9500.00,
    status: "compensado",
    reference: "E2E123456789",
    txid: "TX001",
    category: "transferência",
    attachments: [],
  },
  {
    id: "2",
    date: new Date(2025, 9, 30, 10, 15),
    description: "Recebimento PIX - Cliente ABC",
    type: "entrada",
    debit: null,
    credit: 2500.00,
    balanceAfter: 10000.00,
    status: "compensado",
    reference: "E2E987654321",
    txid: "TX002",
    category: "recebimento",
    attachments: ["nota_fiscal.pdf"],
  },
  {
    id: "3",
    date: new Date(2025, 9, 29, 16, 45),
    description: "Tarifa de manutenção",
    type: "tarifa",
    debit: 15.00,
    credit: null,
    balanceAfter: 7500.00,
    status: "compensado",
    reference: "-",
    txid: "TX003",
    category: "tarifa",
    attachments: [],
  },
  {
    id: "4",
    date: new Date(2025, 9, 29, 9, 20),
    description: "Ajuste de conciliação",
    type: "ajuste",
    debit: null,
    credit: 100.00,
    balanceAfter: 7515.00,
    status: "pendente",
    reference: "ADJ001",
    txid: "TX004",
    category: "ajuste",
    attachments: [],
  },
];

const Extratos = () => {
  const [selectedAccount, setSelectedAccount] = useState("principal");
  const [selectedTransaction, setSelectedTransaction] = useState<any>(null);
  const [sheetOpen, setSheetOpen] = useState(false);
  const [dateRange, setDateRange] = useState<{ from: Date | undefined; to: Date | undefined }>({
    from: undefined,
    to: undefined,
  });
  const [filters, setFilters] = useState({
    type: "all",
    status: "all",
    minValue: "",
    maxValue: "",
    reference: "",
  });
  const [markingStatus, setMarkingStatus] = useState<string>("");
  const [markingNote, setMarkingNote] = useState<string>("");

  const handleTransactionClick = (transaction: any) => {
    setSelectedTransaction(transaction);
    setSheetOpen(true);
  };

  const handleExport = (format: string) => {
    console.log(`Exportando extratos em formato ${format}`);
    // Implementar lógica de exportação
  };

  const handleMarkTransaction = () => {
    console.log(`Marcando transação como ${markingStatus}: ${markingNote}`);
    // Implementar lógica de marcação
    setMarkingStatus("");
    setMarkingNote("");
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "compensado":
        return <CheckCircle2 className="w-4 h-4 text-green-600" />;
      case "pendente":
        return <Clock className="w-4 h-4 text-yellow-600" />;
      default:
        return <AlertCircle className="w-4 h-4 text-gray-600" />;
    }
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case "entrada":
        return "text-green-600";
      case "saída":
        return "text-red-600";
      case "tarifa":
        return "text-orange-600";
      case "ajuste":
        return "text-blue-600";
      default:
        return "text-foreground";
    }
  };

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold">Extratos</h1>
            <p className="text-muted-foreground mt-1">Consulte e gerencie seus lançamentos</p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" onClick={() => handleExport("csv")}>
              <Download className="w-4 h-4 mr-2" />
              CSV
            </Button>
            <Button variant="outline" onClick={() => handleExport("xlsx")}>
              <Download className="w-4 h-4 mr-2" />
              Excel
            </Button>
            <Button variant="outline" onClick={() => handleExport("pdf")}>
              <FileText className="w-4 h-4 mr-2" />
              PDF Assinado
            </Button>
          </div>
        </div>

        {/* Filtros */}
        <Card className="p-6">
          <div className="space-y-4">
            <div className="flex items-center gap-2 mb-4">
              <Filter className="w-5 h-5 text-muted-foreground" />
              <h2 className="text-lg font-semibold">Filtros</h2>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              <div>
                <label className="text-sm font-medium mb-2 block">Conta</label>
                <Select value={selectedAccount} onValueChange={setSelectedAccount}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="principal">Principal</SelectItem>
                    <SelectItem value="marketing">Marketing</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <label className="text-sm font-medium mb-2 block">Tipo</label>
                <Select value={filters.type} onValueChange={(value) => setFilters({...filters, type: value})}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">Todos</SelectItem>
                    <SelectItem value="entrada">Entrada</SelectItem>
                    <SelectItem value="saída">Saída</SelectItem>
                    <SelectItem value="tarifa">Tarifa</SelectItem>
                    <SelectItem value="ajuste">Ajuste</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <label className="text-sm font-medium mb-2 block">Status</label>
                <Select value={filters.status} onValueChange={(value) => setFilters({...filters, status: value})}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">Todos</SelectItem>
                    <SelectItem value="compensado">Compensado</SelectItem>
                    <SelectItem value="pendente">Pendente</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <label className="text-sm font-medium mb-2 block">Período</label>
                <Popover>
                  <PopoverTrigger asChild>
                    <Button variant="outline" className="w-full justify-start text-left font-normal">
                      <CalendarIcon className="mr-2 h-4 w-4" />
                      {dateRange.from ? (
                        dateRange.to ? (
                          <>
                            {format(dateRange.from, "dd/MM/yyyy")} - {format(dateRange.to, "dd/MM/yyyy")}
                          </>
                        ) : (
                          format(dateRange.from, "dd/MM/yyyy")
                        )
                      ) : (
                        <span>Selecione o período</span>
                      )}
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent className="w-auto p-0" align="start">
                    <Calendar
                      mode="range"
                      selected={{ from: dateRange.from, to: dateRange.to }}
                      onSelect={(range: any) => setDateRange({ from: range?.from, to: range?.to })}
                      locale={ptBR}
                      className="pointer-events-auto"
                    />
                  </PopoverContent>
                </Popover>
              </div>

              <div>
                <label className="text-sm font-medium mb-2 block">Valor mínimo</label>
                <Input
                  type="number"
                  placeholder="R$ 0,00"
                  value={filters.minValue}
                  onChange={(e) => setFilters({...filters, minValue: e.target.value})}
                />
              </div>

              <div>
                <label className="text-sm font-medium mb-2 block">Valor máximo</label>
                <Input
                  type="number"
                  placeholder="R$ 0,00"
                  value={filters.maxValue}
                  onChange={(e) => setFilters({...filters, maxValue: e.target.value})}
                />
              </div>

              <div className="lg:col-span-2">
                <label className="text-sm font-medium mb-2 block">Referência</label>
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <Input
                    placeholder="txid, E2E ou descrição..."
                    value={filters.reference}
                    onChange={(e) => setFilters({...filters, reference: e.target.value})}
                    className="pl-10"
                  />
                </div>
              </div>
            </div>

            <div className="flex gap-2 pt-2">
              <Button>Aplicar Filtros</Button>
              <Button variant="outline" onClick={() => {
                setFilters({
                  type: "all",
                  status: "all",
                  minValue: "",
                  maxValue: "",
                  reference: "",
                });
                setDateRange({ from: undefined, to: undefined });
              }}>
                Limpar Filtros
              </Button>
            </div>
          </div>
        </Card>

        {/* Tabela de transações */}
        <Card>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="border-b">
                <tr className="text-left">
                  <th className="p-4 font-medium text-sm">Data/Hora</th>
                  <th className="p-4 font-medium text-sm">Descrição</th>
                  <th className="p-4 font-medium text-sm">Tipo</th>
                  <th className="p-4 font-medium text-sm text-right">Débito</th>
                  <th className="p-4 font-medium text-sm text-right">Crédito</th>
                  <th className="p-4 font-medium text-sm text-right">Saldo Após</th>
                  <th className="p-4 font-medium text-sm">Referência</th>
                  <th className="p-4 font-medium text-sm">Status</th>
                </tr>
              </thead>
              <tbody>
                {mockTransactions.map((transaction) => (
                  <tr
                    key={transaction.id}
                    className="border-b hover:bg-muted/50 cursor-pointer transition-colors"
                    onClick={() => handleTransactionClick(transaction)}
                  >
                    <td className="p-4 text-sm">
                      <div>{format(transaction.date, "dd/MM/yyyy", { locale: ptBR })}</div>
                      <div className="text-xs text-muted-foreground">
                        {format(transaction.date, "HH:mm", { locale: ptBR })}
                      </div>
                    </td>
                    <td className="p-4 text-sm">{transaction.description}</td>
                    <td className="p-4 text-sm">
                      <Badge variant="outline" className={getTypeColor(transaction.type)}>
                        {transaction.type}
                      </Badge>
                    </td>
                    <td className="p-4 text-sm text-right text-red-600">
                      {transaction.debit ? `R$ ${transaction.debit.toFixed(2)}` : "-"}
                    </td>
                    <td className="p-4 text-sm text-right text-green-600">
                      {transaction.credit ? `R$ ${transaction.credit.toFixed(2)}` : "-"}
                    </td>
                    <td className="p-4 text-sm text-right font-medium">
                      R$ {transaction.balanceAfter.toFixed(2)}
                    </td>
                    <td className="p-4 text-sm text-muted-foreground">
                      {transaction.reference}
                    </td>
                    <td className="p-4">
                      <div className="flex items-center gap-2">
                        {getStatusIcon(transaction.status)}
                        <span className="text-sm capitalize">{transaction.status}</span>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          
          <div className="p-4 border-t flex items-center justify-between">
            <p className="text-sm text-muted-foreground">
              Mostrando {mockTransactions.length} de {mockTransactions.length} transações
            </p>
            <div className="flex gap-2">
              <Button variant="outline" size="sm" disabled>Anterior</Button>
              <Button variant="outline" size="sm" disabled>Próxima</Button>
            </div>
          </div>
        </Card>
      </div>

      {/* Drawer de detalhes */}
      <Sheet open={sheetOpen} onOpenChange={setSheetOpen}>
        <SheetContent className="w-full sm:max-w-xl overflow-y-auto">
          {selectedTransaction && (
            <>
              <SheetHeader>
                <SheetTitle>Detalhes da Transação</SheetTitle>
              </SheetHeader>

              <div className="mt-6 space-y-6">
                {/* Informações principais */}
                <div className="space-y-4">
                  <div>
                    <label className="text-sm font-medium text-muted-foreground">Descrição</label>
                    <p className="text-base mt-1">{selectedTransaction.description}</p>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="text-sm font-medium text-muted-foreground">Data/Hora</label>
                      <p className="text-base mt-1">
                        {format(selectedTransaction.date, "dd/MM/yyyy 'às' HH:mm", { locale: ptBR })}
                      </p>
                    </div>
                    <div>
                      <label className="text-sm font-medium text-muted-foreground">Status</label>
                      <div className="flex items-center gap-2 mt-1">
                        {getStatusIcon(selectedTransaction.status)}
                        <span className="capitalize">{selectedTransaction.status}</span>
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="text-sm font-medium text-muted-foreground">Tipo</label>
                      <Badge variant="outline" className={cn("mt-1", getTypeColor(selectedTransaction.type))}>
                        {selectedTransaction.type}
                      </Badge>
                    </div>
                    <div>
                      <label className="text-sm font-medium text-muted-foreground">Valor</label>
                      <p className={cn("text-base font-semibold mt-1", 
                        selectedTransaction.debit ? "text-red-600" : "text-green-600"
                      )}>
                        R$ {(selectedTransaction.debit || selectedTransaction.credit).toFixed(2)}
                      </p>
                    </div>
                  </div>

                  <div>
                    <label className="text-sm font-medium text-muted-foreground">Saldo após transação</label>
                    <p className="text-base font-semibold mt-1">
                      R$ {selectedTransaction.balanceAfter.toFixed(2)}
                    </p>
                  </div>
                </div>

                {/* Referências */}
                <div className="border-t pt-4 space-y-3">
                  <h3 className="font-semibold">Referências</h3>
                  <div>
                    <label className="text-sm font-medium text-muted-foreground">ID da Transação</label>
                    <p className="text-sm mt-1 font-mono">{selectedTransaction.txid}</p>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-muted-foreground">Referência E2E</label>
                    <p className="text-sm mt-1 font-mono">{selectedTransaction.reference}</p>
                  </div>
                </div>

                {/* Anexos */}
                {selectedTransaction.attachments.length > 0 && (
                  <div className="border-t pt-4 space-y-3">
                    <h3 className="font-semibold">Anexos</h3>
                    {selectedTransaction.attachments.map((attachment: string, index: number) => (
                      <div key={index} className="flex items-center gap-2 p-2 border rounded-lg">
                        <Paperclip className="w-4 h-4 text-muted-foreground" />
                        <span className="text-sm flex-1">{attachment}</span>
                        <Button variant="ghost" size="sm">
                          <Download className="w-4 h-4" />
                        </Button>
                      </div>
                    ))}
                  </div>
                )}

                {/* Marcação */}
                <div className="border-t pt-4 space-y-4">
                  <h3 className="font-semibold">Marcação</h3>
                  <Tabs value={markingStatus} onValueChange={setMarkingStatus}>
                    <TabsList className="grid grid-cols-3 w-full">
                      <TabsTrigger value="conciliado">Conciliado</TabsTrigger>
                      <TabsTrigger value="pendente">Pendente</TabsTrigger>
                      <TabsTrigger value="ajuste">Ajuste</TabsTrigger>
                    </TabsList>
                  </Tabs>
                  
                  {markingStatus && (
                    <div className="space-y-3">
                      <div>
                        <label className="text-sm font-medium mb-2 block">Justificativa</label>
                        <Input
                          placeholder="Digite a justificativa..."
                          value={markingNote}
                          onChange={(e) => setMarkingNote(e.target.value)}
                        />
                      </div>
                      <Button onClick={handleMarkTransaction} className="w-full">
                        Salvar Marcação
                      </Button>
                    </div>
                  )}
                </div>

                {/* Comprovante */}
                <div className="border-t pt-4">
                  <Button variant="outline" className="w-full">
                    <FileText className="w-4 h-4 mr-2" />
                    Baixar Comprovante
                  </Button>
                </div>
              </div>
            </>
          )}
        </SheetContent>
      </Sheet>
    </DashboardLayout>
  );
};

export default Extratos;
