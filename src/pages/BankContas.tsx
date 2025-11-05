import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Plus, Building2, DollarSign } from "lucide-react";

const BankContas = () => {
  const contas = [
    { id: 1, nome: "Conta Corrente Principal", banco: "Banco Axel", agencia: "0001", conta: "12345-6", saldo: 125000.50 },
    { id: 2, nome: "Conta Poupança", banco: "Banco Axel", agencia: "0001", conta: "98765-4", saldo: 50000.00 },
    { id: 3, nome: "Conta Investimentos", banco: "Banco Axel", agencia: "0001", conta: "55555-1", saldo: 250000.75 },
  ];

  const formatCurrency = (value: number) =>
    new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(value);

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">Contas Bancárias</h1>
            <p className="text-muted-foreground">
              Gerencie suas contas bancárias
            </p>
          </div>
          <Button className="gap-2">
            <Plus className="w-4 h-4" />
            Nova Conta
          </Button>
        </div>

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {contas.map((conta) => (
            <Card key={conta.id} className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-primary/20 flex items-center justify-center">
                      <Building2 className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <CardTitle className="text-base">{conta.nome}</CardTitle>
                      <p className="text-sm text-muted-foreground">{conta.banco}</p>
                    </div>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Agência:</span>
                  <span className="font-medium">{conta.agencia}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Conta:</span>
                  <span className="font-medium">{conta.conta}</span>
                </div>
                <div className="pt-3 border-t">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">Saldo</span>
                    <div className="flex items-center gap-2">
                      <DollarSign className="w-4 h-4 text-success" />
                      <span className="text-lg font-bold text-success">
                        {formatCurrency(conta.saldo)}
                      </span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </DashboardLayout>
  );
};

export default BankContas;
