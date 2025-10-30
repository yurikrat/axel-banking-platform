import { useState } from "react";
import { ArrowLeft, QrCode } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { useNavigate } from "react-router-dom";

const PixCopiaCola = () => {
  const navigate = useNavigate();
  const [pixCode, setPixCode] = useState("");

  return (
    <DashboardLayout>
      <div className="space-y-6 max-w-2xl mx-auto">
        <div className="flex items-center gap-4">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => navigate("/pix")}
          >
            <ArrowLeft className="w-5 h-5" />
          </Button>
          <h1 className="text-2xl font-bold text-foreground">Cole o código Pix:</h1>
        </div>

        <div className="space-y-6">
          <div>
            <Label className="text-foreground font-medium mb-2 block">Colar</Label>
            <Textarea
              placeholder="..."
              value={pixCode}
              onChange={(e) => setPixCode(e.target.value)}
              className="bg-card border-border resize-none font-mono text-sm min-h-[120px]"
            />
          </div>

          <Button 
            variant="link" 
            className="text-primary p-0 h-auto"
            onClick={() => navigate("/pix/ler-qrcode")}
          >
            <QrCode className="w-4 h-4 mr-2" />
            Ler QR code
          </Button>

          <Button 
            variant="secondary" 
            size="lg" 
            className="w-full"
            disabled={!pixCode.trim()}
            onClick={() => {
              // Logic to process PIX code
            }}
          >
            Continuar
          </Button>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default PixCopiaCola;
