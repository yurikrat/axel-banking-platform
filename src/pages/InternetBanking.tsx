import { useState } from "react";
import { Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { TotalBalanceCard } from "@/components/accounts/TotalBalanceCard";
import { AccountCard } from "@/components/accounts/AccountCard";
import { CreateAccountModal } from "@/components/accounts/CreateAccountModal";
import { useNavigate } from "react-router-dom";

// Mock data - será substituído por dados reais do backend
const mockAccounts = [
  {
    id: "1",
    name: "Conta Principal",
    balance: 2850000.50,
    accountNumber: "12345678",
    agency: "0001",
    ispb: "12345678",
    type: "Principal" as const,
  },
  {
    id: "2",
    name: "Marketing",
    balance: 185000.00,
    accountNumber: "23456789",
    agency: "0001",
    ispb: "12345678",
    type: "Subconta" as const,
    department: "Mídia Digital",
  },
  {
    id: "3",
    name: "Operações",
    balance: 520000.75,
    accountNumber: "34567890",
    agency: "0001",
    ispb: "12345678",
    type: "Subconta" as const,
    department: "Tech",
  },
];

const InternetBanking = () => {
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const navigate = useNavigate();

  const totalBalance = mockAccounts.reduce((sum, account) => sum + account.balance, 0);

  const handleAccountClick = (accountId: string) => {
    navigate(`/account/${accountId}`);
  };

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Contas & Saldos</h1>
          <p className="text-muted-foreground mt-1">
            Visão consolidada das suas contas e subcontas
          </p>
        </div>
        <Button onClick={() => setIsCreateModalOpen(true)} className="gap-2">
          <Plus className="w-4 h-4" />
          Criar Nova Conta
        </Button>
      </div>

      <TotalBalanceCard
        totalBalance={totalBalance}
        accountCount={mockAccounts.length}
        monthlyChange={12.5}
      />

      <div>
        <h2 className="text-xl font-semibold text-foreground mb-4">Suas Contas</h2>
        <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
          {mockAccounts.map((account) => (
            <AccountCard
              key={account.id}
              {...account}
              onClick={() => handleAccountClick(account.id)}
            />
          ))}
        </div>
      </div>

      <CreateAccountModal
        open={isCreateModalOpen}
        onOpenChange={setIsCreateModalOpen}
      />
    </div>
  );
};

export default InternetBanking;
