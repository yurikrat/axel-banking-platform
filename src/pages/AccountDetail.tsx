import { useParams, useNavigate } from "react-router-dom";
import { ArrowLeft, Send, Download, CreditCard, FileText, TrendingUp, TrendingDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { DashboardLayout } from "@/components/layout/DashboardLayout";

// Mock data - será substituído por dados reais
const mockAccountData: Record<string, {
  name: string;
  balance: number;
  blocked: number;
  available: number;
  accountNumber: string;
  agency: string;
  type: string;
  department?: string;
}> = {
  "1": {
    name: "Conta Principal",
    balance: 2850000.50,
    blocked: 50000.00,
    available: 2800000.50,
    accountNumber: "12345678",
    agency: "0001",
    type: "Principal",
  },
  "2": {
    name: "Marketing",
    balance: 185000.00,
    blocked: 5000.00,
    available: 180000.00,
    accountNumber: "23456789",
    agency: "0001",
    type: "Subconta",
    department: "Mídia Digital",
  },
};

const mockTransactions = [
  {
    id: "1",
    date: "2025-01-28",
    time: "14:35",
    description: "PIX Enviado - João Silva",
    type: "debit",
    amount: -15000.00,
    balance: 2850000.50,
  },
  {
    id: "2",
    date: "2025-01-28",
    time: "10:20",
    description: "PIX Recebido - Empresa XYZ",
    type: "credit",
    amount: 85000.00,
    balance: 2865000.50,
  },
  {
    id: "3",
    date: "2025-01-27",
    time: "16:45",
    description: "Transferência entre contas",
    type: "debit",
    amount: -25000.00,
    balance: 2780000.50,
  },
];

const AccountDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  
  const account = mockAccountData[id as keyof typeof mockAccountData];

  if (!account) {
    return (
      <DashboardLayout>
        <div>Conta não encontrada</div>
      </DashboardLayout>
    );
  }

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat("pt-BR", {
      style: "currency",
      currency: "BRL",
    }).format(value);
  };

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex items-center gap-4">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => navigate("/")}
          >
            <ArrowLeft className="w-5 h-5" />
          </Button>
          <div className="flex-1">
            <div className="flex items-center gap-3">
              <h1 className="text-3xl font-bold text-foreground">{account.name}</h1>
              <Badge variant={account.type === "Principal" ? "default" : "secondary"}>
                {account.type}
              </Badge>
              {account.department && (
                <Badge variant="outline">{account.department}</Badge>
              )}
            </div>
            <p className="text-sm text-muted-foreground mt-1">
              Conta: {account.accountNumber} • Agência: {account.agency}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card className="p-6">
            <p className="text-sm text-muted-foreground mb-2">Saldo Total</p>
            <p className="text-3xl font-bold text-balance-positive">
              {formatCurrency(account.balance)}
            </p>
          </Card>

          <Card className="p-6">
            <p className="text-sm text-muted-foreground mb-2">Disponível</p>
            <p className="text-3xl font-bold text-foreground">
              {formatCurrency(account.available)}
            </p>
          </Card>

          <Card className="p-6">
            <p className="text-sm text-muted-foreground mb-2">Bloqueado</p>
            <p className="text-3xl font-bold text-balance-negative">
              {formatCurrency(account.blocked)}
            </p>
          </Card>
        </div>

        <div>
          <h2 className="text-xl font-semibold text-foreground mb-4">Ações Rápidas</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <Card 
              className="p-6 hover:bg-card-hover transition-colors cursor-pointer"
              onClick={() => navigate("/pix")}
            >
              <div className="flex flex-col items-center text-center gap-3">
                <div className="w-12 h-12 rounded-full bg-foreground flex items-center justify-center">
                  <Send className="w-6 h-6 text-background" />
                </div>
                <div>
                  <p className="font-medium text-foreground">Pagar</p>
                  <p className="text-xs text-muted-foreground">PIX ou Transferência</p>
                </div>
              </div>
            </Card>

            <Card 
              className="p-6 hover:bg-card-hover transition-colors cursor-pointer"
              onClick={() => navigate("/pix/receber")}
            >
              <div className="flex flex-col items-center text-center gap-3">
                <div className="w-12 h-12 rounded-full bg-foreground flex items-center justify-center">
                  <Download className="w-6 h-6 text-background" />
                </div>
                <div>
                  <p className="font-medium text-foreground">Receber</p>
                  <p className="text-xs text-muted-foreground">Gerar PIX</p>
                </div>
              </div>
            </Card>

            <Card className="p-6 hover:bg-card-hover transition-colors cursor-pointer">
              <div className="flex flex-col items-center text-center gap-3">
                <div className="w-12 h-12 rounded-full bg-foreground flex items-center justify-center">
                  <FileText className="w-6 h-6 text-background" />
                </div>
                <div>
                  <p className="font-medium text-foreground">Boleto</p>
                  <p className="text-xs text-muted-foreground">Emitir cobrança</p>
                </div>
              </div>
            </Card>

            <Card className="p-6 hover:bg-card-hover transition-colors cursor-pointer">
              <div className="flex flex-col items-center text-center gap-3">
                <div className="w-12 h-12 rounded-full bg-foreground flex items-center justify-center">
                  <CreditCard className="w-6 h-6 text-background" />
                </div>
                <div>
                  <p className="font-medium text-foreground">Cartão</p>
                  <p className="text-xs text-muted-foreground">Gerenciar</p>
                </div>
              </div>
            </Card>
          </div>
        </div>

        <div>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-semibold text-foreground">Últimas Movimentações</h2>
            <Button variant="outline" size="sm">
              Ver Extrato Completo
            </Button>
          </div>

          <Card>
            <div className="divide-y divide-border">
              {mockTransactions.map((transaction) => (
                <div
                  key={transaction.id}
                  className="p-4 hover:bg-card-hover transition-colors"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-start gap-3 flex-1">
                      <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                        transaction.type === "credit" 
                          ? "bg-success/20" 
                          : "bg-destructive/20"
                      }`}>
                        {transaction.type === "credit" ? (
                          <TrendingUp className="w-5 h-5 text-success" />
                        ) : (
                          <TrendingDown className="w-5 h-5 text-destructive" />
                        )}
                      </div>
                      <div className="flex-1">
                        <p className="font-medium text-foreground">
                          {transaction.description}
                        </p>
                        <p className="text-sm text-muted-foreground">
                          {transaction.date} às {transaction.time}
                        </p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className={`text-lg font-semibold ${
                        transaction.type === "credit" 
                          ? "text-balance-positive" 
                          : "text-balance-negative"
                      }`}>
                        {formatCurrency(transaction.amount)}
                      </p>
                      <p className="text-sm text-muted-foreground">
                        Saldo: {formatCurrency(transaction.balance)}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default AccountDetail;
