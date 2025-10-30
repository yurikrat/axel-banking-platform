import { useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { useNavigate } from "react-router-dom";

const PixReceive = () => {
  const navigate = useNavigate();
  const [amount, setAmount] = useState("1.000,00");
  const [description, setDescription] = useState("");
  const [showAdvanced, setShowAdvanced] = useState(false);

  const formatCurrency = (value: string) => {
    const numbers = value.replace(/\D/g, "");
    const formatted = (Number(numbers) / 100).toLocaleString("pt-BR", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    });
    return formatted;
  };

  const handleAmountChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const formatted = formatCurrency(e.target.value);
    setAmount(formatted);
  };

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
          <h1 className="text-2xl font-bold text-foreground">Qual valor você quer receber?</h1>
        </div>

        <div className="space-y-6">
          <div>
            <Label htmlFor="amount" className="text-sm text-muted-foreground mb-2 block">
              R$
            </Label>
            <Input
              id="amount"
              type="text"
              value={amount}
              onChange={handleAmountChange}
              className="text-4xl font-bold h-auto py-4 bg-transparent border-0 border-b border-border rounded-none focus-visible:ring-0 text-foreground"
            />
            <p className="text-sm text-muted-foreground mt-2">
              Saldo: R$2.356,70
            </p>
          </div>

          <Button variant="link" className="text-primary p-0 h-auto">
            Não especificar um valor
            <ArrowRight className="w-4 h-4 ml-2" />
          </Button>

          <div>
            <Label htmlFor="description" className="text-foreground font-semibold mb-2 block">
              Descrição
            </Label>
            <Textarea
              id="description"
              placeholder="Deixe uma descrição"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="bg-card border-border resize-none"
              rows={3}
            />
          </div>

          <div className="flex items-center justify-between">
            <Label htmlFor="advanced" className="text-foreground font-medium">
              Opções avançadas
            </Label>
            <Switch
              id="advanced"
              checked={showAdvanced}
              onCheckedChange={setShowAdvanced}
            />
          </div>

          {showAdvanced && (
            <div className="space-y-4 p-4 bg-card rounded-lg border border-border">
              <p className="text-sm text-muted-foreground">
                Aqui você pode configurar opções adicionais como validade do QR Code,
                permitir alteração do valor, etc.
              </p>
            </div>
          )}

          <Button 
            variant="cta" 
            size="lg" 
            className="w-full"
            onClick={() => {
              // Logic to generate PIX QR code
            }}
          >
            Confirmar
          </Button>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default PixReceive;
