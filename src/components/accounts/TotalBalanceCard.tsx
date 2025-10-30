import { TrendingUp, Eye, EyeOff } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useState } from "react";

interface TotalBalanceCardProps {
  totalBalance: number;
  accountCount: number;
  monthlyChange?: number;
}

export const TotalBalanceCard = ({
  totalBalance,
  accountCount,
  monthlyChange = 0,
}: TotalBalanceCardProps) => {
  const [showBalance, setShowBalance] = useState(true);

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat("pt-BR", {
      style: "currency",
      currency: "BRL",
    }).format(value);
  };

  const formatPercentage = (value: number) => {
    return `${value >= 0 ? "+" : ""}${value.toFixed(2)}%`;
  };

  return (
    <Card className="p-8 bg-gradient-primary border-0 shadow-glow relative overflow-hidden">
      <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -mr-32 -mt-32" />
      <div className="absolute bottom-0 left-0 w-48 h-48 bg-white/5 rounded-full -ml-24 -mb-24" />
      
      <div className="relative">
        <div className="flex items-start justify-between mb-6">
          <div>
            <p className="text-primary-foreground/80 text-sm font-medium mb-1">
              Saldo Total das Contas
            </p>
            <p className="text-primary-foreground/60 text-xs">
              {accountCount} {accountCount === 1 ? "conta" : "contas"} ativas
            </p>
          </div>
          <Button
            variant="ghost"
            size="icon"
            className="text-primary-foreground hover:bg-white/10"
            onClick={() => setShowBalance(!showBalance)}
          >
            {showBalance ? (
              <Eye className="w-5 h-5" />
            ) : (
              <EyeOff className="w-5 h-5" />
            )}
          </Button>
        </div>

        <div className="space-y-3">
          <h2 className="text-5xl font-bold text-primary-foreground">
            {showBalance ? formatCurrency(totalBalance) : "••••••••"}
          </h2>

          {monthlyChange !== 0 && (
            <div className="flex items-center gap-2">
              <div className={`flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium ${
                monthlyChange >= 0 
                  ? "bg-success/20 text-success-foreground" 
                  : "bg-destructive/20 text-destructive-foreground"
              }`}>
                <TrendingUp className="w-3.5 h-3.5" />
                {formatPercentage(monthlyChange)}
              </div>
              <span className="text-primary-foreground/60 text-xs">
                vs. mês anterior
              </span>
            </div>
          )}
        </div>
      </div>
    </Card>
  );
};
