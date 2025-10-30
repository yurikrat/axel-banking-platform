import { useState } from "react";
import { ArrowLeft, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { useNavigate } from "react-router-dom";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";

const recentContacts = [
  { id: "1", name: "Distribuidora Polar", initials: "D" },
  { id: "2", name: "R&R Contabilidade", initials: "R" },
  { id: "3", name: "Carlos Almeida Silva", initials: "C" },
  { id: "4", name: "CELESC", initials: "C" },
];

const allContacts = [
  { id: "3", name: "Carlos Almeida Silva", initials: "C" },
  { id: "4", name: "CELESC", initials: "C" },
  { id: "1", name: "Distribuidora Polar", initials: "D" },
  { id: "5", name: "Dudalina", initials: "D" },
];

const PixSend = () => {
  const navigate = useNavigate();
  const [pixKey, setPixKey] = useState("");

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
          <h1 className="text-2xl font-bold text-foreground">Para quem você quer enviar?</h1>
        </div>

        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-muted-foreground" />
          <Input
            placeholder="Digite ou cole uma chave Pix"
            value={pixKey}
            onChange={(e) => setPixKey(e.target.value)}
            className="pl-10 bg-card border-border"
          />
        </div>

        <div>
          <h2 className="text-sm font-medium text-foreground mb-4">Contatos recentes</h2>
          <div className="flex gap-4 overflow-x-auto pb-2">
            {recentContacts.map((contact) => (
              <button
                key={contact.id}
                className="flex flex-col items-center gap-2 min-w-[70px]"
              >
                <Avatar className="w-14 h-14 bg-muted">
                  <AvatarFallback className="bg-muted text-foreground font-semibold">
                    {contact.initials}
                  </AvatarFallback>
                </Avatar>
                <p className="text-xs text-muted-foreground text-center line-clamp-2">
                  {contact.name}
                </p>
              </button>
            ))}
          </div>
        </div>

        <div>
          <h2 className="text-sm font-medium text-foreground mb-4">Todos os contatos</h2>
          <div className="space-y-1">
            {Object.entries(
              allContacts.reduce((acc, contact) => {
                const letter = contact.name[0].toUpperCase();
                if (!acc[letter]) acc[letter] = [];
                acc[letter].push(contact);
                return acc;
              }, {} as Record<string, typeof allContacts>)
            ).map(([letter, contacts]) => (
              <div key={letter}>
                <div className="text-sm font-semibold text-muted-foreground py-2">
                  {letter}
                </div>
                {contacts.map((contact) => (
                  <button
                    key={contact.id}
                    className="w-full flex items-center gap-3 p-3 rounded-lg hover:bg-card-hover transition-colors"
                  >
                    <Avatar className="w-10 h-10 bg-muted">
                      <AvatarFallback className="bg-muted text-foreground font-semibold">
                        {contact.initials}
                      </AvatarFallback>
                    </Avatar>
                    <p className="text-foreground font-medium">{contact.name}</p>
                  </button>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default PixSend;
