import { NavLink } from "react-router-dom";
import { 
  Home, 
  CreditCard, 
  ArrowLeftRight, 
  Building2, 
  Settings, 
  HelpCircle,
  Wallet
} from "lucide-react";
import { cn } from "@/lib/utils";

const navigation = [
  { name: "Internet Banking", href: "/", icon: Wallet, current: true },
  { name: "Gateway", href: "/gateway", icon: ArrowLeftRight, current: false },
  { name: "Bank", href: "/bank", icon: Building2, current: false },
  { name: "Configurações", href: "/settings", icon: Settings, current: false },
  { name: "Suporte", href: "/support", icon: HelpCircle, current: false },
];

export const Sidebar = () => {
  return (
    <aside className="w-64 bg-sidebar border-r border-sidebar-border flex flex-col">
      <div className="h-16 flex items-center px-6 border-b border-sidebar-border">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-gradient-primary flex items-center justify-center">
            <Wallet className="w-5 h-5 text-white" />
          </div>
          <div>
            <h1 className="text-sm font-semibold text-sidebar-foreground">BetFinance</h1>
            <p className="text-xs text-muted-foreground">Plataforma Financeira</p>
          </div>
        </div>
      </div>

      <nav className="flex-1 px-3 py-6 space-y-1">
        {navigation.map((item) => (
          <NavLink
            key={item.name}
            to={item.href}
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
