import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import AccountDetail from "./pages/AccountDetail";
import Extratos from "./pages/Extratos";
import Transferencias from "./pages/Transferencias";
import Aprovacoes from "./pages/Aprovacoes";
import Boletos from "./pages/Boletos";
import Cartoes from "./pages/Cartoes";
import LimitesPoliticas from "./pages/LimitesPoliticas";
import FavorecidosAgenda from "./pages/FavorecidosAgenda";
import Compliance from "./pages/Compliance";
import BIFinanceiro from "./pages/BIFinanceiro";
import AuditoriaLogs from "./pages/AuditoriaLogs";
import Gateway from "./pages/Gateway";
import GatewayDocumentos from "./pages/GatewayDocumentos";
import GatewayRelatorios from "./pages/GatewayRelatorios";
import GatewayProvedores from "./pages/GatewayProvedores";
import PixArea from "./pages/PixArea";
import PixSend from "./pages/PixSend";
import PixReceive from "./pages/PixReceive";
import PixQRCode from "./pages/PixQRCode";
import PixCopiaCola from "./pages/PixCopiaCola";
import NotFound from "./pages/NotFound";
import Bank from "./pages/Bank";
import BankContas from "./pages/BankContas";
import BankTransacoes from "./pages/BankTransacoes";
import BankConciliacao from "./pages/BankConciliacao";
import BankRelatorios from "./pages/BankRelatorios";
import BankConfiguracoes from "./pages/BankConfiguracoes";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/account/:id" element={<AccountDetail />} />
          <Route path="/extratos" element={<Extratos />} />
          <Route path="/transferencias" element={<Transferencias />} />
          <Route path="/aprovacoes" element={<Aprovacoes />} />
          <Route path="/boletos" element={<Boletos />} />
          <Route path="/cartoes" element={<Cartoes />} />
          <Route path="/limites-politicas" element={<LimitesPoliticas />} />
          <Route path="/favorecidos-agenda" element={<FavorecidosAgenda />} />
          <Route path="/compliance" element={<Compliance />} />
          <Route path="/bi-financeiro" element={<BIFinanceiro />} />
          <Route path="/auditoria-logs" element={<AuditoriaLogs />} />
          <Route path="/gateway" element={<Gateway />} />
          <Route path="/gateway/documentos" element={<GatewayDocumentos />} />
          <Route path="/gateway/relatorios" element={<GatewayRelatorios />} />
          <Route path="/gateway/provedores" element={<GatewayProvedores />} />
          <Route path="/pix" element={<PixArea />} />
          <Route path="/pix/enviar" element={<PixSend />} />
          <Route path="/pix/receber" element={<PixReceive />} />
          <Route path="/pix/ler-qrcode" element={<PixQRCode />} />
          <Route path="/pix/copia-cola" element={<PixCopiaCola />} />
          <Route path="/bank" element={<Bank />} />
          <Route path="/bank/contas" element={<BankContas />} />
          <Route path="/bank/transacoes" element={<BankTransacoes />} />
          <Route path="/bank/conciliacao" element={<BankConciliacao />} />
          <Route path="/bank/relatorios" element={<BankRelatorios />} />
          <Route path="/bank/configuracoes" element={<BankConfiguracoes />} />
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
