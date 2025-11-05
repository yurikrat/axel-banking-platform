import { NavLink } from "react-router-dom";
import { AxelLogo, AxelLogoText } from "@/components/AxelLogo";
import { 
  Home, 
  CreditCard, 
  ArrowLeftRight, 
  Building2, 
  Settings, 
  HelpCircle,
  Wallet,
  ChevronDown,
  ChevronRight
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useState } from "react";

const navigation = [
  { 
    name: "Internet Banking", 
    icon: Wallet, 
    subItems: [
      { name: "Contas", href: "/" },
      { name: "Extratos", href: "/extratos" },
      { name: "Transferências", href: "/transferencias" },
      { name: "Aprovações", href: "/aprovacoes" },
      { name: "Boletos", href: "/boletos" },
      { name: "Cartões", href: "/cartoes" },
      { name: "Limites & Políticas", href: "/limites-politicas" },
      { name: "Favorecidos & Agenda", href: "/favorecidos-agenda" },
      { name: "Compliance", href: "/compliance" },
      { name: "BI Financeiro", href: "/bi-financeiro" },
      { name: "Auditoria & Logs", href: "/auditoria-logs" },
    ]
  },
  { 
    name: "Gateway", 
    icon: ArrowLeftRight,
    subItems: [
      { name: "Home", href: "/gateway" },
      { name: "Documentos", href: "/gateway/documentos" },
      { name: "Relatórios", href: "/gateway/relatorios" },
      { name: "Provedores", href: "/gateway/provedores" },
    ]
  },
  { 
    name: "Bank", 
    icon: Building2,
    subItems: [
      { name: "Dashboard", href: "/bank" },
      { name: "Contas Bancárias", href: "/bank/contas" },
      { name: "Transações", href: "/bank/transacoes" },
      { name: "Conciliação", href: "/bank/conciliacao" },
      { name: "Relatórios", href: "/bank/relatorios" },
      { name: "Configurações", href: "/bank/configuracoes" },
    ]
  },
  { name: "Configurações", href: "/settings", icon: Settings },
  { name: "Suporte", href: "/support", icon: HelpCircle },
];

export const Sidebar = () => {
  const [openMenus, setOpenMenus] = useState<string[]>(["Internet Banking", "Gateway", "Bank"]);

  const toggleMenu = (name: string) => {
    setOpenMenus(prev => 
      prev.includes(name) 
        ? prev.filter(item => item !== name)
        : [...prev, name]
    );
  };

  return (
    <aside className="w-64 bg-sidebar border-r border-sidebar-border flex flex-col">
      <div className="h-16 flex items-center px-6 border-b border-sidebar-border">
        <div className="flex items-center gap-3">
          <AxelLogo className="w-8 h-8" />
          <div>
            <AxelLogoText className="text-base text-sidebar-foreground" />
            <p className="text-xs text-primary">Pagamentos Blockchain</p>
          </div>
        </div>
      </div>

      <nav className="flex-1 px-3 py-6 space-y-1">
        {navigation.map((item) => (
          <div key={item.name}>
            {item.subItems ? (
              <>
                <button
                  onClick={() => toggleMenu(item.name)}
                  className={cn(
                    "w-full flex items-center justify-between gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-200",
                    "text-muted-foreground hover:bg-sidebar-accent/50 hover:text-sidebar-foreground"
                  )}
                >
                  <div className="flex items-center gap-3">
                    <item.icon className="w-5 h-5" />
                    {item.name}
                  </div>
                  {openMenus.includes(item.name) ? (
                    <ChevronDown className="w-4 h-4" />
                  ) : (
                    <ChevronRight className="w-4 h-4" />
                  )}
                </button>
                {openMenus.includes(item.name) && (
                  <div className="ml-4 mt-1 space-y-1">
                    {item.subItems.map((subItem) => (
                      <NavLink
                        key={subItem.name}
                        to={subItem.href}
                        end
                        className={({ isActive }) =>
                          cn(
                            "flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-all duration-200",
                            isActive
                              ? "bg-sidebar-accent text-sidebar-accent-foreground"
                              : "text-muted-foreground hover:bg-sidebar-accent/50 hover:text-sidebar-foreground"
                          )
                        }
                      >
                        {subItem.name}
                      </NavLink>
                    ))}
                  </div>
                )}
              </>
            ) : (
              <NavLink
                to={item.href!}
                end
                className={({ isActive }) =>
                  cn(
                    "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-200",
                    isActive
                      ? "bg-sidebar-accent text-sidebar-accent-foreground shadow-sm"
                      : "text-muted-foreground hover:bg-sidebar-accent/50 hover:text-sidebar-foreground"
                  )
                }
              >
                <item.icon className="w-5 h-5" />
                {item.name}
              </NavLink>
            )}
          </div>
        ))}
      </nav>

      <div className="p-4 border-t border-sidebar-border">
        <div className="flex items-center gap-3 px-3 py-2">
          <div className="w-9 h-9 rounded-full bg-primary/20 flex items-center justify-center">
            <span className="text-sm font-semibold text-primary">AD</span>
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium text-sidebar-foreground truncate">Admin User</p>
            <p className="text-xs text-muted-foreground truncate">admin@betfinance.com</p>
          </div>
        </div>
      </div>
    </aside>
  );
};
