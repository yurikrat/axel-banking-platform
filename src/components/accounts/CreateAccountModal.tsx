import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { ChevronRight, ChevronLeft, Check } from "lucide-react";
import { toast } from "sonner";

interface CreateAccountModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

const steps = [
  { id: 1, name: "Informações Básicas" },
  { id: 2, name: "Identificação Bancária" },
  { id: 3, name: "Acessos" },
  { id: 4, name: "Limites e Alertas" },
  { id: 5, name: "Revisão" },
];

export const CreateAccountModal = ({ open, onOpenChange }: CreateAccountModalProps) => {
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState({
    name: "",
    department: "",
    owner: "",
    description: "",
    accountNumber: "",
    agency: "",
    ispb: "",
    members: [] as string[],
    pixLimit: "",
    minBalance: "",
  });

  const handleNext = () => {
    if (currentStep === 2) {
      // Auto-generate banking data
      setFormData({
        ...formData,
        accountNumber: Math.floor(10000000 + Math.random() * 90000000).toString(),
        agency: "0001",
        ispb: "12345678",
      });
    }
    
    if (currentStep < 5) {
      setCurrentStep(currentStep + 1);
    } else {
      handleSubmit();
    }
  };

  const handleBack = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleSubmit = () => {
    toast.success("Subconta criada com sucesso!", {
      description: `A conta "${formData.name}" foi criada e já está disponível.`,
    });
    onOpenChange(false);
    setCurrentStep(1);
    setFormData({
      name: "",
      department: "",
      owner: "",
      description: "",
      accountNumber: "",
      agency: "",
      ispb: "",
      members: [],
      pixLimit: "",
      minBalance: "",
    });
  };

  const renderStepContent = () => {
    switch (currentStep) {
      case 1:
        return (
          <div className="space-y-4">
            <div>
              <Label htmlFor="name">Nome da Conta *</Label>
              <Input
                id="name"
                placeholder="Ex: Marketing"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="mt-1.5"
              />
            </div>
            <div>
              <Label htmlFor="department">Departamento/Unidade</Label>
              <Input
                id="department"
                placeholder="Ex: Mídia Digital"
                value={formData.department}
                onChange={(e) => setFormData({ ...formData, department: e.target.value })}
                className="mt-1.5"
              />
            </div>
            <div>
              <Label htmlFor="owner">Responsável/Owner *</Label>
              <Input
                id="owner"
                placeholder="Selecionar usuário"
                value={formData.owner}
                onChange={(e) => setFormData({ ...formData, owner: e.target.value })}
                className="mt-1.5"
              />
            </div>
            <div>
              <Label htmlFor="description">Descrição</Label>
              <Textarea
                id="description"
                placeholder="Breve descrição do propósito desta conta"
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                className="mt-1.5"
                rows={3}
              />
            </div>
          </div>
        );

      case 2:
        return (
          <div className="space-y-4">
            <p className="text-sm text-muted-foreground">
              Os dados bancários foram gerados automaticamente:
            </p>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label>Número da Conta</Label>
                <Input value={formData.accountNumber} disabled className="mt-1.5" />
              </div>
              <div>
                <Label>Agência</Label>
                <Input value={formData.agency} disabled className="mt-1.5" />
              </div>
              <div>
                <Label>ISPB</Label>
                <Input value={formData.ispb} disabled className="mt-1.5" />
              </div>
              <div>
                <Label>Tipo</Label>
                <Input value="Subconta" disabled className="mt-1.5" />
              </div>
            </div>
          </div>
        );

      case 3:
        return (
          <div className="space-y-4">
            <div>
              <Label>Membros com Acesso</Label>
              <p className="text-sm text-muted-foreground mb-3">
                Selecione os usuários que poderão visualizar e gerenciar esta conta
              </p>
              <Input placeholder="Buscar usuário..." className="mt-1.5" />
            </div>
            <div className="border border-border rounded-lg p-4 space-y-2">
              <p className="text-sm font-medium">Membros selecionados: 0</p>
              <p className="text-xs text-muted-foreground">
                Nenhum membro adicionado ainda
              </p>
            </div>
          </div>
        );

      case 4:
        return (
          <div className="space-y-4">
            <div>
              <Label htmlFor="pixLimit">Limite PIX Diário (R$)</Label>
              <Input
                id="pixLimit"
                type="number"
                placeholder="Ex: 50000"
                value={formData.pixLimit}
                onChange={(e) => setFormData({ ...formData, pixLimit: e.target.value })}
                className="mt-1.5"
              />
            </div>
            <div>
              <Label htmlFor="minBalance">Saldo Mínimo para Alerta (R$)</Label>
              <Input
                id="minBalance"
                type="number"
                placeholder="Ex: 10000"
                value={formData.minBalance}
                onChange={(e) => setFormData({ ...formData, minBalance: e.target.value })}
                className="mt-1.5"
              />
            </div>
            <div className="border border-border rounded-lg p-4 space-y-2">
              <Label className="text-sm font-medium">Notificações</Label>
              <div className="space-y-2 text-sm">
                <label className="flex items-center gap-2">
                  <input type="checkbox" className="rounded" defaultChecked />
                  <span className="text-foreground">E-mail para movimentações acima de R$ 10.000</span>
                </label>
                <label className="flex items-center gap-2">
                  <input type="checkbox" className="rounded" defaultChecked />
                  <span className="text-foreground">Alerta de saldo baixo</span>
                </label>
              </div>
            </div>
          </div>
        );

      case 5:
        return (
          <div className="space-y-4">
            <div className="bg-card border border-border rounded-lg p-6 space-y-4">
              <div>
                <p className="text-sm text-muted-foreground">Nome da Conta</p>
                <p className="text-lg font-semibold text-foreground">{formData.name || "-"}</p>
              </div>
              {formData.department && (
                <div>
                  <p className="text-sm text-muted-foreground">Departamento</p>
                  <p className="text-foreground">{formData.department}</p>
                </div>
              )}
              <div>
                <p className="text-sm text-muted-foreground">Responsável</p>
                <p className="text-foreground">{formData.owner || "-"}</p>
              </div>
              <div className="pt-4 border-t border-border">
                <p className="text-sm text-muted-foreground mb-2">Dados Bancários</p>
                <div className="grid grid-cols-2 gap-3 text-sm">
                  <div>
                    <span className="text-muted-foreground">Conta:</span>{" "}
                    <span className="font-medium text-foreground">{formData.accountNumber}</span>
                  </div>
                  <div>
                    <span className="text-muted-foreground">Agência:</span>{" "}
                    <span className="font-medium text-foreground">{formData.agency}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[600px] bg-card border-border">
        <DialogHeader>
          <DialogTitle className="text-foreground">Criar Nova Conta</DialogTitle>
          <DialogDescription className="text-muted-foreground">
            Passo {currentStep} de {steps.length}: {steps[currentStep - 1].name}
          </DialogDescription>
        </DialogHeader>

        <div className="flex items-center justify-between mb-6">
          {steps.map((step) => (
            <div key={step.id} className="flex items-center">
              <div
                className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium transition-colors ${
                  step.id === currentStep
                    ? "bg-primary text-primary-foreground"
                    : step.id < currentStep
                    ? "bg-success text-success-foreground"
                    : "bg-muted text-muted-foreground"
                }`}
              >
                {step.id < currentStep ? (
                  <Check className="w-4 h-4" />
                ) : (
                  step.id
                )}
              </div>
              {step.id < steps.length && (
                <div
                  className={`w-12 h-0.5 mx-1 ${
                    step.id < currentStep ? "bg-success" : "bg-muted"
                  }`}
                />
              )}
            </div>
          ))}
        </div>

        <div className="py-4">{renderStepContent()}</div>

        <div className="flex items-center justify-between pt-4 border-t border-border">
          <Button
            variant="outline"
            onClick={handleBack}
            disabled={currentStep === 1}
          >
            <ChevronLeft className="w-4 h-4 mr-2" />
            Voltar
          </Button>
          <Button onClick={handleNext}>
            {currentStep === 5 ? (
              <>
                <Check className="w-4 h-4 mr-2" />
                Criar Conta
              </>
            ) : (
              <>
                Próximo
                <ChevronRight className="w-4 h-4 ml-2" />
              </>
            )}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
};
