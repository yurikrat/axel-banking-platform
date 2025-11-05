import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ArrowUpRight, ArrowDownLeft, Calendar } from "lucide-react";

const BankTransacoes = () => {
  const transacoes = [
    { id: 1, tipo: "entrada", descricao: "Transferência recebida", valor: 5000.00, data: "2024-11-05", status: "concluída" },
    { id: 2, tipo: "saida", descricao: "Pagamento de fornecedor", valor: 2500.00, data: "2024-11-05", status: "concluída" },
    { id: 3, tipo: "entrada", descricao: "PIX recebido", valor: 1200.00, data: "2024-11-04", status: "concluída" },
    { id: 4, tipo: "saida", descricao: "TED enviada", valor: 8000.00, data: "2024-11-04", status: "concluída" },
    { id: 5, tipo: "entrada", descricao: "Depósito", valor: 15000.00, data: "2024-11-03", status: "concluída" },
    { id: 6, tipo: "saida", descricao: "Pagamento de boleto", valor: 3500.00, data: "2024-11-03", status: "pendente" },
  ];

  const formatCurrency = (value: number) =>
    new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(value);

  const formatDate = (date: string) =>
    new Date(date).toLocaleDateString('pt-BR', { day: '2-digit', month: 'short', year: 'numeric' });

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Transações</h1>
          <p className="text-muted-foreground">
            Histórico de movimentações bancárias
          </p>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Transações Recentes</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {transacoes.map((transacao) => (
                <div
                  key={transacao.id}
                  className="flex items-center justify-between p-4 rounded-lg border border-border hover:bg-accent/50 transition-colors"
                >
                  <div className="flex items-center gap-4">
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                      transacao.tipo === "entrada" 
                        ? "bg-success/20" 
                        : "bg-destructive/20"
                    }`}>
                      {transacao.tipo === "entrada" ? (
                        <ArrowDownLeft className="w-5 h-5 text-success" />
                      ) : (
                        <ArrowUpRight className="w-5 h-5 text-destructive" />
                      )}
                    </div>
                    <div>
                      <p className="font-medium">{transacao.descricao}</p>
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <Calendar className="w-3 h-3" />
                        {formatDate(transacao.data)}
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <Badge variant={transacao.status === "concluída" ? "default" : "secondary"}>
                      {transacao.status}
                    </Badge>
                    <p className={`text-lg font-bold ${
                      transacao.tipo === "entrada" 
                        ? "text-success" 
                        : "text-destructive"
                    }`}>
                      {transacao.tipo === "entrada" ? "+" : "-"}
                      {formatCurrency(transacao.valor)}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
};

export default BankTransacoes;
