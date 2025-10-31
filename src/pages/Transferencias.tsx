import { useState } from "react";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { ArrowLeftRight, Upload, Calendar, Users } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const Transferencias = () => {
  const { toast } = useToast();
  const [activeTab, setActiveTab] = useState("minhas-contas");

  // Estado para Entre Minhas Contas
  const [contaOrigem, setContaOrigem] = useState("");
  const [contaDestino, setContaDestino] = useState("");
  const [valorInterno, setValorInterno] = useState("");
  const [memoInterno, setMemoInterno] = useState("");

  // Estado para PIX Terceiros
  const [contaOrigemPix, setContaOrigemPix] = useState("");
  const [chavePix, setChavePix] = useState("");
  const [valorPix, setValorPix] = useState("");
  const [descricaoPix, setDescricaoPix] = useState("");

  // Estado para Agendamento
  const [contaAgenda, setContaAgenda] = useState("");
  const [favorecidoAgenda, setFavorecidoAgenda] = useState("");
  const [valorAgenda, setValorAgenda] = useState("");
  const [frequencia, setFrequencia] = useState("");
  const [dataInicio, setDataInicio] = useState("");

  const contas = [
    { id: "1", nome: "Principal", saldo: "R$ 125.430,00" },
    { id: "2", nome: "Marketing", saldo: "R$ 45.230,00" },
    { id: "3", nome: "Operações", saldo: "R$ 78.900,00" },
  ];

  const favorecidos = [
    { id: "1", nome: "João Silva", chave: "joao@email.com" },
    { id: "2", nome: "Maria Santos", chave: "123.456.789-00" },
    { id: "3", nome: "Empresa XYZ", chave: "12.345.678/0001-00" },
  ];

  const handleTransferenciaInterna = () => {
    if (!contaOrigem || !contaDestino || !valorInterno) {
      toast({
        title: "Campos obrigatórios",
        description: "Preencha todos os campos necessários",
        variant: "destructive",
      });
      return;
    }

    toast({
      title: "Transferência iniciada",
      description: "Aguardando confirmação 2FA...",
    });

    // Simulação de sucesso após 2FA
    setTimeout(() => {
      toast({
        title: "Transferência concluída",
        description: `Transferido ${valorInterno} com sucesso. ID: TRF-${Math.random().toString(36).substr(2, 9).toUpperCase()}`,
      });
      setContaOrigem("");
      setContaDestino("");
      setValorInterno("");
      setMemoInterno("");
    }, 2000);
  };

  const handlePixTerceiros = () => {
    if (!contaOrigemPix || !chavePix || !valorPix) {
      toast({
        title: "Campos obrigatórios",
        description: "Preencha todos os campos necessários",
        variant: "destructive",
      });
      return;
    }

    toast({
      title: "PIX iniciado",
      description: "Validando chave PIX...",
    });

    setTimeout(() => {
      const e2e = `E${Math.random().toString(36).substr(2, 32).toUpperCase()}`;
      const txid = `TXN-${Math.random().toString(36).substr(2, 9).toUpperCase()}`;
      
      toast({
        title: "PIX enviado com sucesso",
        description: (
          <div className="space-y-1">
            <p>E2E: {e2e.substring(0, 20)}...</p>
            <p>TxID: {txid}</p>
            <Button
              variant="link"
              size="sm"
              className="h-auto p-0"
              onClick={() => {
                navigator.clipboard.writeText(e2e);
                toast({ title: "E2E copiado!" });
              }}
            >
              Copiar E2E
            </Button>
          </div>
        ),
      });
      setContaOrigemPix("");
      setChavePix("");
      setValorPix("");
      setDescricaoPix("");
    }, 2000);
  };

  const handleAgendamento = () => {
    if (!contaAgenda || !favorecidoAgenda || !valorAgenda || !frequencia || !dataInicio) {
      toast({
        title: "Campos obrigatórios",
        description: "Preencha todos os campos necessários",
        variant: "destructive",
      });
      return;
    }

    toast({
      title: "Agendamento criado",
      description: `Transferência ${frequencia} agendada a partir de ${dataInicio}`,
    });
    setContaAgenda("");
    setFavorecidoAgenda("");
    setValorAgenda("");
    setFrequencia("");
    setDataInicio("");
  };

  const handleUploadLote = () => {
    toast({
      title: "Upload de lote",
      description: "Funcionalidade de upload de CSV será implementada",
    });
  };

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Transferências</h1>
          <p className="text-muted-foreground mt-2">
            Gerencie transferências internas, PIX, agendamentos e lotes
          </p>
        </div>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="minhas-contas" className="flex items-center gap-2">
              <ArrowLeftRight className="w-4 h-4" />
              Minhas Contas
            </TabsTrigger>
            <TabsTrigger value="pix-terceiros" className="flex items-center gap-2">
              <Users className="w-4 h-4" />
              PIX Terceiros
            </TabsTrigger>
            <TabsTrigger value="agenda" className="flex items-center gap-2">
              <Calendar className="w-4 h-4" />
              Agenda/Recorrentes
            </TabsTrigger>
            <TabsTrigger value="lote" className="flex items-center gap-2">
              <Upload className="w-4 h-4" />
              Lote CSV
            </TabsTrigger>
          </TabsList>

          {/* Entre Minhas Contas */}
          <TabsContent value="minhas-contas" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Transferir entre contas</CardTitle>
                <CardDescription>
                  Movimente recursos entre suas contas de forma rápida e segura
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="conta-origem">Conta de Origem</Label>
                    <Select value={contaOrigem} onValueChange={setContaOrigem}>
                      <SelectTrigger id="conta-origem">
                        <SelectValue placeholder="Selecione a conta" />
                      </SelectTrigger>
                      <SelectContent>
                        {contas.map((conta) => (
                          <SelectItem key={conta.id} value={conta.id}>
                            {conta.nome} - {conta.saldo}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="conta-destino">Conta de Destino</Label>
                    <Select value={contaDestino} onValueChange={setContaDestino}>
                      <SelectTrigger id="conta-destino">
                        <SelectValue placeholder="Selecione a conta" />
                      </SelectTrigger>
                      <SelectContent>
                        {contas
                          .filter((c) => c.id !== contaOrigem)
                          .map((conta) => (
                            <SelectItem key={conta.id} value={conta.id}>
                              {conta.nome} - {conta.saldo}
                            </SelectItem>
                          ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="valor-interno">Valor</Label>
                  <Input
                    id="valor-interno"
                    type="text"
                    placeholder="R$ 0,00"
                    value={valorInterno}
                    onChange={(e) => setValorInterno(e.target.value)}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="memo-interno">Descrição (opcional)</Label>
                  <Textarea
                    id="memo-interno"
                    placeholder="Adicione uma descrição para esta transferência"
                    value={memoInterno}
                    onChange={(e) => setMemoInterno(e.target.value)}
                    rows={3}
                  />
                </div>

                <div className="flex justify-end gap-2 pt-4">
                  <Button variant="outline">Cancelar</Button>
                  <Button onClick={handleTransferenciaInterna}>
                    Confirmar Transferência
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* PIX para Terceiros */}
          <TabsContent value="pix-terceiros" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Enviar PIX para terceiros</CardTitle>
                <CardDescription>
                  Realize transferências PIX para qualquer pessoa ou empresa
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="conta-origem-pix">Conta de Origem</Label>
                  <Select value={contaOrigemPix} onValueChange={setContaOrigemPix}>
                    <SelectTrigger id="conta-origem-pix">
                      <SelectValue placeholder="Selecione a conta" />
                    </SelectTrigger>
                    <SelectContent>
                      {contas.map((conta) => (
                        <SelectItem key={conta.id} value={conta.id}>
                          {conta.nome} - {conta.saldo}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="favorecido">Favorecido</Label>
                  <Select value={chavePix} onValueChange={setChavePix}>
                    <SelectTrigger id="favorecido">
                      <SelectValue placeholder="Selecione ou adicione favorecido" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="novo">+ Novo Favorecido</SelectItem>
                      {favorecidos.map((fav) => (
                        <SelectItem key={fav.id} value={fav.chave}>
                          {fav.nome} - {fav.chave}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                {chavePix === "novo" && (
                  <div className="space-y-2">
                    <Label htmlFor="chave-pix-nova">Chave PIX</Label>
                    <Input
                      id="chave-pix-nova"
                      type="text"
                      placeholder="CPF, CNPJ, E-mail, Telefone ou Chave Aleatória"
                    />
                  </div>
                )}

                <div className="space-y-2">
                  <Label htmlFor="valor-pix">Valor</Label>
                  <Input
                    id="valor-pix"
                    type="text"
                    placeholder="R$ 0,00"
                    value={valorPix}
                    onChange={(e) => setValorPix(e.target.value)}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="descricao-pix">Descrição</Label>
                  <Textarea
                    id="descricao-pix"
                    placeholder="Motivo da transferência"
                    value={descricaoPix}
                    onChange={(e) => setDescricaoPix(e.target.value)}
                    rows={3}
                  />
                </div>

                <div className="flex justify-end gap-2 pt-4">
                  <Button variant="outline">Cancelar</Button>
                  <Button onClick={handlePixTerceiros}>Enviar PIX</Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Agenda/Recorrentes */}
          <TabsContent value="agenda" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Agendar transferência recorrente</CardTitle>
                <CardDescription>
                  Configure transferências automáticas periódicas
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="conta-agenda">Conta de Origem</Label>
                    <Select value={contaAgenda} onValueChange={setContaAgenda}>
                      <SelectTrigger id="conta-agenda">
                        <SelectValue placeholder="Selecione a conta" />
                      </SelectTrigger>
                      <SelectContent>
                        {contas.map((conta) => (
                          <SelectItem key={conta.id} value={conta.id}>
                            {conta.nome} - {conta.saldo}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="favorecido-agenda">Favorecido</Label>
                    <Select value={favorecidoAgenda} onValueChange={setFavorecidoAgenda}>
                      <SelectTrigger id="favorecido-agenda">
                        <SelectValue placeholder="Selecione o favorecido" />
                      </SelectTrigger>
                      <SelectContent>
                        {favorecidos.map((fav) => (
                          <SelectItem key={fav.id} value={fav.id}>
                            {fav.nome}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="valor-agenda">Valor</Label>
                    <Input
                      id="valor-agenda"
                      type="text"
                      placeholder="R$ 0,00"
                      value={valorAgenda}
                      onChange={(e) => setValorAgenda(e.target.value)}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="frequencia">Frequência</Label>
                    <Select value={frequencia} onValueChange={setFrequencia}>
                      <SelectTrigger id="frequencia">
                        <SelectValue placeholder="Selecione a frequência" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="diario">Diário</SelectItem>
                        <SelectItem value="semanal">Semanal</SelectItem>
                        <SelectItem value="quinzenal">Quinzenal</SelectItem>
                        <SelectItem value="mensal">Mensal</SelectItem>
                        <SelectItem value="trimestral">Trimestral</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="data-inicio">Data de Início</Label>
                    <Input
                      id="data-inicio"
                      type="date"
                      value={dataInicio}
                      onChange={(e) => setDataInicio(e.target.value)}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="data-fim">Data de Fim (opcional)</Label>
                    <Input id="data-fim" type="date" />
                  </div>
                </div>

                <div className="flex justify-end gap-2 pt-4">
                  <Button variant="outline">Cancelar</Button>
                  <Button onClick={handleAgendamento}>Criar Agendamento</Button>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Agendamentos ativos</CardTitle>
                <CardDescription>Gerencie suas transferências programadas</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Nenhum agendamento ativo no momento
                </p>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Lote CSV */}
          <TabsContent value="lote" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Upload de lote CSV</CardTitle>
                <CardDescription>
                  Envie múltiplas transferências de uma só vez
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="border-2 border-dashed border-border rounded-lg p-8 text-center space-y-4">
                  <Upload className="w-12 h-12 mx-auto text-muted-foreground" />
                  <div>
                    <h3 className="font-semibold text-foreground mb-1">
                      Arraste seu arquivo CSV ou clique para selecionar
                    </h3>
                    <p className="text-sm text-muted-foreground">
                      Tamanho máximo: 5MB
                    </p>
                  </div>
                  <Button onClick={handleUploadLote}>Selecionar Arquivo</Button>
                </div>

                <div className="space-y-2">
                  <h4 className="font-semibold text-sm">Template CSV</h4>
                  <p className="text-sm text-muted-foreground mb-2">
                    Baixe o modelo com as colunas necessárias
                  </p>
                  <Button variant="outline" size="sm">
                    Baixar Template
                  </Button>
                </div>

                <div className="rounded-lg bg-muted p-4">
                  <h4 className="font-semibold text-sm mb-2">Colunas obrigatórias:</h4>
                  <ul className="text-sm text-muted-foreground space-y-1">
                    <li>• conta_origem</li>
                    <li>• favorecido (chave PIX, CPF ou CNPJ)</li>
                    <li>• nome</li>
                    <li>• valor</li>
                    <li>• descricao</li>
                    <li>• data (opcional)</li>
                    <li>• id_externo (opcional)</li>
                  </ul>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </DashboardLayout>
  );
};

export default Transferencias;
