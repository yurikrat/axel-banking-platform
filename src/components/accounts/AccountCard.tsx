import { ArrowUpRight, Eye, EyeOff } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useState } from "react";

interface AccountCardProps {
  name: string;
  balance: number;
  accountNumber: string;
  agency: string;
  ispb: string;
  type: "Principal" | "Subconta";
  department?: string;
  onClick?: () => void;
}

export const AccountCard = ({
  name,
  balance,
  accountNumber,
  agency,
  ispb,
  type,
  department,
  onClick,
}: AccountCardProps) => {
  const [showBalance, setShowBalance] = useState(true);

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat("pt-BR", {
      style: "currency",
      currency: "BRL",
    }).format(value);
  };

  return (
    <Card
      className="p-6 hover:bg-card-hover transition-all duration-200 cursor-pointer border-border group"
      onClick={onClick}
    >
      <div className="flex items-start justify-between mb-4">
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-1">
            <h3 className="text-lg font-semibold text-foreground">{name}</h3>
            <Badge variant={type === "Principal" ? "default" : "secondary"} className="text-xs">
              {type}
            </Badge>
            {department && (
              <Badge variant="outline" className="text-xs">
                {department}
              </Badge>
            )}
          </div>
        </div>
        <Button
          variant="ghost"
          size="icon"
          className="opacity-0 group-hover:opacity-100 transition-opacity"
          onClick={(e) => {
            e.stopPropagation();
            setShowBalance(!showBalance);
          }}
        >
          {showBalance ? <Eye className="w-4 h-4" /> : <EyeOff className="w-4 h-4" />}
        </Button>
      </div>

      <div className="space-y-3">
        <div>
          <p className="text-xs text-muted-foreground mb-1">Saldo disponível</p>
          <p className={`text-2xl font-bold ${balance >= 0 ? "text-balance-positive" : "text-balance-negative"}`}>
            {showBalance ? formatCurrency(balance) : "••••••"}
          </p>
        </div>

        <div className="pt-3 border-t border-border">
          <div className="grid grid-cols-3 gap-4 text-xs">
            <div>
              <p className="text-muted-foreground mb-0.5">Conta</p>
              <p className="font-medium text-foreground">{accountNumber}</p>
            </div>
            <div>
              <p className="text-muted-foreground mb-0.5">Agência</p>
              <p className="font-medium text-foreground">{agency}</p>
            </div>
            <div>
              <p className="text-muted-foreground mb-0.5">ISPB</p>
              <p className="font-medium text-foreground">{ispb}</p>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-4 flex items-center text-sm text-primary opacity-0 group-hover:opacity-100 transition-opacity">
        Ver detalhes <ArrowUpRight className="w-4 h-4 ml-1" />
      </div>
    </Card>
  );
};
