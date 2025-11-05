import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { FileText, Download } from "lucide-react";

const BankRelatorios = () => {
  const relatorios = [
    { id: 1, nome: "Relatório Mensal de Transações", tipo: "PDF", data: "2024-11-01" },
    { id: 2, nome: "Análise de Fluxo de Caixa", tipo: "Excel", data: "2024-11-01" },
    { id: 3, nome: "Demonstrativo de Saldos", tipo: "PDF", data: "2024-10-31" },
    { id: 4, nome: "Relatório de Conciliação", tipo: "PDF", data: "2024-10-31" },
  ];

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Relatórios</h1>
          <p className="text-muted-foreground">
            Gere e visualize relatórios financeiros
          </p>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Relatórios Disponíveis</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {relatorios.map((relatorio) => (
                <div
                  key={relatorio.id}
                  className="flex items-center justify-between p-4 rounded-lg border border-border hover:bg-accent/50 transition-colors"
                >
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-lg bg-primary/20 flex items-center justify-center">
                      <FileText className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <p className="font-medium">{relatorio.nome}</p>
                      <p className="text-sm text-muted-foreground">
                        {relatorio.tipo} • {new Date(relatorio.data).toLocaleDateString('pt-BR')}
                      </p>
                    </div>
                  </div>
                  <Button variant="outline" size="sm" className="gap-2">
                    <Download className="w-4 h-4" />
                    Baixar
                  </Button>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Gerar Novo Relatório</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground mb-4">
              Selecione o tipo de relatório e o período desejado para gerar um novo documento.
            </p>
            <Button>Novo Relatório</Button>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
};

export default BankRelatorios;
