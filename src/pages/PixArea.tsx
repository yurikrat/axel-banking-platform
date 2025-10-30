import { ArrowUpRight, ArrowDownLeft, QrCode, Copy, Plus } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { useNavigate } from "react-router-dom";

const PixArea = () => {
  const navigate = useNavigate();

  return (
    <DashboardLayout>
      <div className="space-y-6 max-w-4xl mx-auto">
        <div>
          <h1 className="text-3xl font-bold text-foreground mb-2">Área Pix</h1>
          <p className="text-muted-foreground">Gerencie suas transações PIX</p>
        </div>

        {/* Ações */}
        <div>
          <h2 className="text-lg font-semibold text-foreground mb-4">Ações</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <Card 
              className="p-6 hover:bg-card-hover transition-colors cursor-pointer"
              onClick={() => navigate("/pix/enviar")}
            >
              <div className="flex flex-col items-center text-center gap-3">
                <div className="w-14 h-14 rounded-full bg-foreground flex items-center justify-center">
                  <ArrowUpRight className="w-6 h-6 text-background" />
                </div>
                <p className="font-medium text-foreground">Enviar</p>
              </div>
            </Card>

            <Card 
              className="p-6 hover:bg-card-hover transition-colors cursor-pointer"
              onClick={() => navigate("/pix/receber")}
            >
              <div className="flex flex-col items-center text-center gap-3">
                <div className="w-14 h-14 rounded-full bg-foreground flex items-center justify-center">
                  <ArrowDownLeft className="w-6 h-6 text-background" />
                </div>
                <p className="font-medium text-foreground">Receber</p>
              </div>
            </Card>

            <Card 
              className="p-6 hover:bg-card-hover transition-colors cursor-pointer"
              onClick={() => navigate("/pix/ler-qrcode")}
            >
              <div className="flex flex-col items-center text-center gap-3">
                <div className="w-14 h-14 rounded-full bg-foreground flex items-center justify-center">
                  <QrCode className="w-6 h-6 text-background" />
                </div>
                <p className="font-medium text-foreground">Ler QR Code</p>
              </div>
            </Card>

            <Card 
              className="p-6 hover:bg-card-hover transition-colors cursor-pointer"
              onClick={() => navigate("/pix/copia-cola")}
            >
              <div className="flex flex-col items-center text-center gap-3">
                <div className="w-14 h-14 rounded-full bg-foreground flex items-center justify-center">
                  <Copy className="w-6 h-6 text-background" />
                </div>
                <p className="font-medium text-foreground">Pix Copia e Cola</p>
              </div>
            </Card>
          </div>
        </div>

        {/* Minhas chaves */}
        <div>
          <h2 className="text-lg font-semibold text-foreground mb-4">Minhas chaves</h2>
          <Card>
            <div className="divide-y divide-border">
              <div className="p-4 flex items-center justify-between hover:bg-card-hover transition-colors cursor-pointer">
                <div>
                  <p className="font-medium text-foreground">CPF</p>
                  <p className="text-sm text-muted-foreground">123.456.789-10</p>
                </div>
                <ArrowUpRight className="w-5 h-5 text-muted-foreground" />
              </div>
            </div>
          </Card>
          
          <Button 
            variant="link" 
            className="mt-3 text-primary"
            onClick={() => navigate("/pix/cadastrar-chave")}
          >
            <Plus className="w-4 h-4 mr-2" />
            Cadastrar uma nova chave
          </Button>
        </div>

        {/* Pix agendado */}
        <div>
          <h2 className="text-lg font-semibold text-foreground mb-4">Pix agendado</h2>
          <Card className="p-4 hover:bg-card-hover transition-colors cursor-pointer">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-primary/20 flex items-center justify-center">
                  <QrCode className="w-5 h-5 text-primary" />
                </div>
                <p className="font-medium text-foreground">Ver agendamentos</p>
              </div>
              <ArrowUpRight className="w-5 h-5 text-muted-foreground" />
            </div>
          </Card>

          <Button 
            variant="link" 
            className="mt-3 text-primary"
          >
            <Plus className="w-4 h-4 mr-2" />
            Agendar Pix
          </Button>
        </div>

        {/* Meus limites */}
        <div>
          <h2 className="text-lg font-semibold text-foreground mb-4">Meus limites</h2>
          <Card className="p-4 hover:bg-card-hover transition-colors cursor-pointer">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-warning/20 flex items-center justify-center">
                  <ArrowUpRight className="w-5 h-5 text-warning" />
                </div>
                <p className="font-medium text-foreground">Limites Pix</p>
              </div>
              <ArrowUpRight className="w-5 h-5 text-muted-foreground" />
            </div>
          </Card>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default PixArea;
