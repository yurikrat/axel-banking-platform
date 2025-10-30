import { ArrowLeft, Camera } from "lucide-react";
import { Button } from "@/components/ui/button";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { useNavigate } from "react-router-dom";

const PixQRCode = () => {
  const navigate = useNavigate();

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
        </div>

        <div className="relative aspect-[3/4] bg-gradient-to-b from-background/50 to-background rounded-lg overflow-hidden">
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-64 h-64 border-2 border-primary/50 rounded-lg"></div>
          </div>
          
          <div className="absolute top-8 left-0 right-0 px-8">
            <div className="bg-card/90 backdrop-blur-sm p-4 rounded-lg shadow-lg">
              <div className="flex items-center gap-3">
                <Camera className="w-5 h-5 text-foreground" />
                <p className="text-sm text-foreground">
                  Aponte a câmera para o QR code para realizar o pagamento
                </p>
              </div>
            </div>
          </div>

          <div className="absolute bottom-8 left-0 right-0 px-8">
            <Button
              variant="secondary"
              size="lg"
              className="w-full"
              onClick={() => navigate("/pix/copia-cola")}
            >
              Ou digite o código Pix
            </Button>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default PixQRCode;
